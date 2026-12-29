<?php

namespace App\Http\Middleware;

use App\Enums\Role;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureRole
{
    /**
     * Batasi halaman untuk peran tertentu. Kunjungan biasa dialihkan ke halaman yang boleh dibuka, bukan galat 403.
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $role = $request->user()->role;

        if (in_array($role->value, $roles, true)) {
            return $next($request);
        }

        abort_if($request->expectsJson() || ! $request->isMethod('GET'), 403, 'Peranmu tidak punya akses ke aksi ini.');

        $home = match ($role) {
            Role::Reseller => 'toko.catalog',
            Role::Warehouse => 'app.rekap',
            default => 'app.dashboard',
        };

        return redirect()->route($home)->with('toast', [
            'title' => $roles === [Role::Owner->value] ? 'Khusus Owner' : 'Halaman ini tidak tersedia untuk peranmu',
            'desc' => $roles === [Role::Owner->value] ? 'Masuk sebagai Owner untuk membuka halaman ini.' : '',
            'tone' => 'light',
        ]);
    }
}
