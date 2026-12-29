<?php

namespace App\Http\Controllers;

use App\Enums\Role;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class AuthController extends Controller
{
    public function create(): View|RedirectResponse
    {
        return view('auth.masuk');
    }

    public function store(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ], [
            'email.required' => 'Isi email dulu.',
            'email.email' => 'Format email belum benar.',
            'password.required' => 'Isi kata sandi dulu.',
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            throw ValidationException::withMessages(['email' => 'Email atau kata sandi salah.']);
        }

        return $this->enter($request);
    }

    /**
     * Tombol "Masuk cepat" untuk presentasi. Hanya ada pada mode demo.
     */
    public function demo(Request $request, string $role): RedirectResponse
    {
        abort_unless(config('prapesan.demo'), 404);

        Auth::login(User::query()->where('role', $role === 'owner' ? Role::Owner : Role::Admin)->oldest('id')->firstOrFail());

        return $this->enter($request);
    }

    public function destroy(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    private function enter(Request $request): RedirectResponse
    {
        $request->session()->regenerate();
        $user = $request->user();
        $user->forceFill(['last_active_at' => now(), 'invited_at' => null])->save();

        return redirect()->intended(route($user->role === Role::Reseller ? 'toko.catalog' : 'app.dashboard'))->with('toast', [
            'title' => "Masuk sebagai {$user->name}",
            'desc' => $user->role->value.(config('prapesan.demo') ? ' · data contoh Nurra Label' : ''),
            'tone' => 'light',
        ]);
    }
}
