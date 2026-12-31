<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;

/** Peran dan tugas seorang anggota di sebuah proyek. */
class MemberProject extends Pivot
{
    protected function casts(): array
    {
        return ['tasks' => 'array'];
    }
}
