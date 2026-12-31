<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerifyAdminPin
{
    public function handle(Request $request, Closure $next): Response
    {
        $pin = (string) config('portfolio.admin_pin');

        if ($pin === '') {
            return response()->json(['message' => 'PIN belum diatur. Isi ADMIN_PIN di backend/.env.'], 403);
        }

        if (! hash_equals($pin, trim((string) $request->header('X-Admin-Pin')))) {
            return response()->json(
                ['message' => 'Kode PIN salah. Masukkan PIN yang benar untuk menghapus atau mereset data.'],
                403
            );
        }

        return $next($request);
    }
}
