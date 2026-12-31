<?php

namespace Tests\Feature;

use App\Models\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

class PortfolioApiTest extends TestCase
{
    use RefreshDatabase;

    protected $seed = true;

    private const PIN = ['X-Admin-Pin' => 'pin-untuk-tes'];

    private function nim(): array
    {
        return ['X-Member-Nim' => $this->source('members')[0]['nim']];
    }

    private function source(string $name): array
    {
        $data = File::json(database_path("data/{$name}.json"));

        // Isian yang tidak ditulis di data awal dikirim API sebagai teks kosong.
        return $name === 'projects'
            ? array_map(fn ($project) => [...$project, 'problem' => $project['problem'] ?? '', 'solution' => $project['solution'] ?? ''], $data)
            : $data;
    }

    private function input(array $changes = []): array
    {
        return [
            'title' => 'KantinKu — Pesan Kantin',
            'category' => 'Web App',
            'status' => '',
            'summary' => 'Aplikasi pemesanan kantin kampus.',
            'problem' => '',
            'solution' => '',
            'techStack' => ['Vue 3', 'Laravel'],
            'memberIds' => ['rayhan', 'farhan'],
            'features' => [],
            'flow' => null,
            'contributions' => [
                'rayhan' => ['role' => 'Frontend', 'tasks' => ['Membuat menu.']],
                'farhan' => ['role' => '', 'tasks' => []],
            ],
            'demoUrl' => '',
            'repoUrl' => 'https://github.com/contoh/kantinku',
            ...$changes,
        ];
    }

    public function test_data_awal_sama_persis_dengan_data_frontend(): void
    {
        $this->assertEquals($this->source('members'), $this->getJson('/api/members')->assertOk()->json('data'));
        $this->assertEquals($this->source('projects'), $this->getJson('/api/projects')->assertOk()->json('data'));
    }

    public function test_menampilkan_satu_proyek_dan_404_dalam_json(): void
    {
        $this->getJson('/api/projects/hrms-antara')->assertOk()->assertJsonPath('data.id', 'hrms-antara');
        $this->get('/api/projects/tidak-ada')->assertNotFound()->assertExactJson(['message' => 'Data tidak ditemukan.']);
    }

    public function test_menambah_proyek_dan_menaruhnya_paling_atas(): void
    {
        $this->postJson('/api/projects', $this->input(), $this->nim())
            ->assertCreated()
            ->assertJsonPath('data.id', 'kantinku-pesan-kantin')
            ->assertJsonPath('data.status', 'Proyek kelompok')
            ->assertJsonPath('data.memberIds', ['rayhan', 'farhan'])
            ->assertJsonPath('data.contributions.rayhan.tasks', ['Membuat menu.'])
            ->assertJsonPath('data.demoUrl', '');

        $this->getJson('/api/projects')->assertJsonPath('data.0.id', 'kantinku-pesan-kantin');
    }

    public function test_judul_yang_sama_tetap_mendapat_id_berbeda(): void
    {
        $this->postJson('/api/projects', $this->input(), $this->nim());
        $this->postJson('/api/projects', $this->input(), $this->nim())
            ->assertCreated()->assertJsonPath('data.id', 'kantinku-pesan-kantin-2');
        $this->postJson('/api/projects', $this->input(['title' => '!!!']), $this->nim())
            ->assertCreated()->assertJsonPath('data.id', 'proyek-baru');
    }

    public function test_mengubah_proyek_tanpa_mengubah_id_dan_urutan(): void
    {
        $flow = ['shape' => 'line', 'steps' => ['Pesan', 'Ambil']];
        $this->putJson('/api/projects/hrms-antara', $this->input(['flow' => $flow, 'memberIds' => ['farhan']]), $this->nim())
            ->assertOk()
            ->assertJsonPath('data.title', 'KantinKu — Pesan Kantin')
            ->assertJsonPath('data.flow', $flow)
            ->assertJsonPath('data.memberIds', ['farhan']);

        $this->getJson('/api/projects')->assertJsonPath('data.0.id', 'hrms-antara');
        $this->putJson('/api/projects/tidak-ada', $this->input(), $this->nim())->assertNotFound();
    }

    public function test_menghapus_dan_mereset_proyek(): void
    {
        $this->deleteJson('/api/projects/hrms-antara', [], self::PIN)->assertOk();
        $this->getJson('/api/projects/hrms-antara')->assertNotFound();
        $this->assertDatabaseMissing('member_project', ['project_id' => 'hrms-antara']);

        $data = $this->postJson('/api/projects/reset', [], self::PIN)->assertOk()->json('data');
        $this->assertEquals($this->source('projects'), $data);
    }

    public function test_menolak_nim_dan_pin_yang_salah(): void
    {
        $count = Project::count();

        foreach ([[], ['X-Member-Nim' => '999']] as $headers) {
            $this->postJson('/api/projects', $this->input(), $headers)->assertForbidden();
            $this->putJson('/api/projects/hrms-antara', $this->input(), $headers)->assertForbidden();
        }
        foreach ([[], ['X-Admin-Pin' => '000'], $this->nim()] as $headers) {
            $this->deleteJson('/api/projects/hrms-antara', [], $headers)->assertForbidden();
            $this->postJson('/api/projects/reset', [], $headers)->assertForbidden();
        }

        $this->assertSame($count, Project::count());
    }

    public function test_pin_kosong_di_env_tidak_membuka_akses(): void
    {
        config(['portfolio.admin_pin' => '']);
        $this->deleteJson('/api/projects/hrms-antara')->assertForbidden();
        $this->assertDatabaseHas('projects', ['id' => 'hrms-antara']);
    }

    public function test_menolak_isian_yang_salah(): void
    {
        $wrong = [
            'title' => 'ab',
            'category' => 'Semua',
            'summary' => 'pendek',
            'techStack' => [],
            'memberIds' => ['orang-lain'],
            'repoUrl' => 'javascript:alert(1)',
        ];

        $response = $this->postJson('/api/projects', $this->input($wrong), $this->nim())->assertUnprocessable();
        $response->assertJsonValidationErrors(['title', 'category', 'summary', 'techStack', 'memberIds.0', 'repoUrl']);
        $response->assertJsonPath('errors.title.0', 'Judul proyek minimal 3 karakter.');
    }

    public function test_seeder_yang_diulang_tidak_menghapus_proyek_baru(): void
    {
        $this->postJson('/api/projects', $this->input(), $this->nim())->assertCreated();
        $count = Project::count();
        $this->seed();
        $this->assertSame($count, Project::count());
    }

    public function test_isian_dengan_bentuk_aneh_ditolak_tanpa_error_server(): void
    {
        $cases = [
            ['title' => ['array']], ['title' => str_repeat('a', 151)], ['summary' => null], ['techStack' => 'Vue'],
            ['techStack' => [['x']]], ['techStack' => ['a' => 'Vue']], ['memberIds' => 'rayhan'], ['memberIds' => [['rayhan']]],
            ['memberIds' => ['rayhan', 'rayhan']], ['contributions' => 'x'], ['contributions' => ['rayhan' => 'x']],
            ['contributions' => ['rayhan' => ['tasks' => 'x']]], ['contributions' => ['rayhan' => ['role' => ['x']]]],
            ['flow' => 'x'], ['flow' => ['shape' => 'aneh', 'steps' => ['a']]], ['flow' => ['shape' => 'line']],
            ['flow' => ['shape' => 'split', 'steps' => ['a']]], ['features' => [['x']]], ['demoUrl' => ['x']],
        ];
        foreach ($cases as $case) {
            $status = $this->postJson('/api/projects', $this->input($case), $this->nim())->status();
            $this->assertSame(422, $status, json_encode($case));
        }
        $this->call('POST', '/api/projects', [], [], [], [
            'HTTP_X_MEMBER_NIM' => $this->nim()['X-Member-Nim'], 'CONTENT_TYPE' => 'application/json',
        ], '{rusak')->assertUnprocessable();
    }

    public function test_teks_berisi_simbol_disimpan_apa_adanya(): void
    {
        $text = "Jum'at <b>\"x\"</b> 🚀 '); DROP TABLE projects;--";
        $id = $this->postJson('/api/projects', $this->input(['title' => $text, 'summary' => $text]), $this->nim())
            ->assertCreated()->json('data.id');

        $this->getJson("/api/projects/{$id}")->assertJsonPath('data.title', $text)->assertJsonPath('data.summary', $text);
        $this->assertMatchesRegularExpression('/^[a-z0-9]+(-[a-z0-9]+)*$/', $id);
    }

    public function test_tugas_dari_orang_di_luar_proyek_diabaikan(): void
    {
        $this->postJson('/api/projects', $this->input([
            'memberIds' => ['farhan'],
            'contributions' => ['rayhan' => ['role' => 'X', 'tasks' => ['Y']]],
        ]), $this->nim())->assertCreated()->assertJsonPath('data.contributions', ['farhan' => ['role' => '', 'tasks' => []]]);
    }

    public function test_judul_panjang_yang_sama_tetap_unik(): void
    {
        $title = str_repeat('panjang sekali ', 9);
        foreach (range(1, 3) as $_) {
            $ids[] = $this->postJson('/api/projects', $this->input(['title' => $title]), $this->nim())->assertCreated()->json('data.id');
        }
        $this->assertCount(3, array_unique($ids));
    }

    public function test_method_yang_tidak_didukung_dibalas_json(): void
    {
        $this->patch('/api/projects')->assertStatus(405)->assertHeader('Content-Type', 'application/json');
        $this->get('/api/alamat-salah')->assertNotFound()->assertHeader('Content-Type', 'application/json');
    }

    public function test_mengosongkan_semua_proyek_tetap_membalas_daftar(): void
    {
        Project::query()->delete();
        $this->getJson('/api/projects')->assertOk()->assertExactJson(['data' => []]);
        $this->postJson('/api/projects', $this->input(), $this->nim())->assertCreated();
    }
}
