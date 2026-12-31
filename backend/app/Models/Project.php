<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class Project extends Model
{
    public const CATEGORIES = ['Web App', 'UI/UX', 'Mobile', 'Game', 'Data'];

    public $incrementing = false;

    protected $keyType = 'string';

    protected $guarded = [];

    protected function casts(): array
    {
        return ['tech_stack' => 'array', 'features' => 'array', 'flow' => 'array'];
    }

    public function members(): BelongsToMany
    {
        return $this->belongsToMany(Member::class)
            ->using(MemberProject::class)
            ->withPivot('role', 'tasks', 'position')
            ->orderByPivot('position');
    }

    /** Menyimpan isian dari frontend (camelCase) beserta anggota dan tugasnya. */
    public function saveFromInput(array $input): self
    {
        return DB::transaction(function () use ($input) {
            $memberIds = array_values($input['memberIds']);

            $this->fill([
                'title' => $input['title'],
                'category' => $input['category'],
                'status' => ($input['status'] ?? null)
                    ?: (count($memberIds) > 1 ? 'Proyek kelompok' : 'Proyek individu'),
                'summary' => $input['summary'],
                'problem' => $input['problem'] ?? null,
                'solution' => $input['solution'] ?? null,
                'tech_stack' => $input['techStack'],
                'features' => $input['features'] ?? [],
                'flow' => $input['flow'] ?? null,
                'demo_url' => $input['demoUrl'] ?? null,
                'repo_url' => $input['repoUrl'] ?? null,
            ])->save();

            $members = [];
            foreach ($memberIds as $position => $memberId) {
                $entry = $input['contributions'][$memberId] ?? [];
                $members[$memberId] = [
                    'role' => $entry['role'] ?? null,
                    'tasks' => $entry['tasks'] ?? [],
                    'position' => $position,
                ];
            }
            $this->members()->sync($members);

            return $this->load('members');
        });
    }

    /** Membuat ID dari judul, misalnya "KantinKu v2" menjadi "kantinku-v2". */
    public static function makeId(string $title): string
    {
        $base = trim(Str::limit(Str::slug($title), 48, ''), '-') ?: 'proyek-baru';
        $id = $base;
        for ($number = 2; self::whereKey($id)->exists(); $number++) {
            $id = "{$base}-{$number}";
        }

        return $id;
    }

    /** Menghapus semua proyek, lalu mengisinya lagi dari data awal. */
    public static function resetToDefault(): void
    {
        DB::transaction(function () {
            self::query()->delete();
            foreach (File::json(database_path('data/projects.json')) as $order => $data) {
                (new self(['id' => $data['id'], 'sort_order' => $order]))->saveFromInput($data);
            }
        });
    }
}
