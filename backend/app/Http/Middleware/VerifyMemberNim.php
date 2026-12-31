<?php

namespace App\Http\Middleware;

use App\Models\Member;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerifyMemberNim
{
    public function handle(Request $request, Closure $next): Response
    {
        $nim = trim((string) $request->header('X-Member-Nim'));

        if ($nim === '' || Member::where('nim', $nim)->doesntExist()) {
            return response()->json(
                ['message' => 'NIM tidak terdaftar sebagai anggota Kelompok 2 (SI-23-02).'],
                403
            );
        }

        return $next($request);
    }
}
