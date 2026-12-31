<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => response()->json([
    'name' => 'API Portofolio Kelompok 2 (SI-23-02)',
    'endpoints' => [url('/api/members'), url('/api/projects')],
], options: JSON_UNESCAPED_SLASHES));
