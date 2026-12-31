<?php

use App\Http\Controllers\MemberController;
use App\Http\Controllers\ProjectController;
use App\Http\Middleware\VerifyAdminPin;
use App\Http\Middleware\VerifyMemberNim;
use Illuminate\Support\Facades\Route;

// Semua alamat di sini otomatis diawali /api.

// Bisa dilihat siapa saja
Route::get('/members', [MemberController::class, 'index']);
Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{project}', [ProjectController::class, 'show']);

// Butuh NIM anggota (header X-Member-Nim)
Route::middleware(VerifyMemberNim::class)->group(function () {
    Route::post('/projects', [ProjectController::class, 'store']);
    Route::put('/projects/{project}', [ProjectController::class, 'update']);
});

// Butuh PIN (header X-Admin-Pin)
Route::middleware(VerifyAdminPin::class)->group(function () {
    Route::post('/projects/reset', [ProjectController::class, 'reset']);
    Route::delete('/projects/{project}', [ProjectController::class, 'destroy']);
});
