<?php

namespace Database\Seeders;

use App\Models\Member;
use App\Models\Project;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        foreach (File::json(database_path('data/members.json')) as $order => $data) {
            Member::updateOrCreate(['id' => $data['id']], [...$data, 'sort_order' => $order]);
        }

        // Hanya diisi saat masih kosong, supaya proyek yang ditambah lewat web tidak hilang.
        if (Project::doesntExist()) {
            Project::resetToDefault();
        }
    }
}
