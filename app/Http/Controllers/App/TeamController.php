<?php

namespace App\Http\Controllers\App;

use App\Enums\Role;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\Clock;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class TeamController extends Controller
{
    private const SEATS = 5;

    public function index(): View
    {
        return view('app.pengaturan-tim', ['members' => User::query()->staff()->oldest('id')->get(), 'seats' => self::SEATS]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:80'],
            'email' => ['required', 'email', 'max:120', Rule::unique('users')],
            'role' => ['required', Rule::in([Role::Admin->value, Role::Warehouse->value])],
        ], ['email.unique' => 'Email ini sudah dipakai akun lain.', 'email.email' => 'Format email belum benar.']);

        if (User::query()->staff()->count() >= self::SEATS) {
            throw ValidationException::withMessages(['name' => 'Kursi paket Usaha sudah penuh ('.self::SEATS.' dari '.self::SEATS.').']);
        }

        User::create($data + ['password' => Str::password(32), 'invited_at' => Clock::now()]);

        return response()->json(['title' => "{$data['name']} ditambahkan ke tim", 'desc' => 'Menunggu anggota mengatur kata sandi'], 201);
    }

    public function update(Request $request, User $user): JsonResponse
    {
        $data = $request->validate(['role' => ['required', Rule::in([Role::Admin->value, Role::Warehouse->value])]]);
        abort_unless(in_array($user->role, [Role::Admin, Role::Warehouse], true), 403, 'Peran akun ini tidak bisa diubah.');
        $user->update($data);

        return response()->json(['title' => "Peran {$user->name} diubah ke {$data['role']}"]);
    }
}
