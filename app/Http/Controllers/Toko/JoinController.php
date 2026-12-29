<?php

namespace App\Http\Controllers\Toko;

use App\Enums\PartnerStatus;
use App\Enums\Role;
use App\Http\Controllers\Controller;
use App\Models\Level;
use App\Models\Partner;
use App\Models\User;
use App\Support\Clock;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class JoinController extends Controller
{
    public function create(): View
    {
        return view('store.gabung');
    }

    /**
     * Reseller langsung aktif, Agen menunggu persetujuan pemilik toko.
     */
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:80', Rule::unique('partners')],
            'phone' => ['required', 'string', 'max:20', 'regex:/^[0-9 ]{8,}$/'],
            'city' => ['nullable', 'string', 'max:80'],
            'level' => ['required', Rule::in(['Reseller', 'Agen'])],
        ], [
            'name.required' => 'Isi nama toko dulu.',
            'name.unique' => 'Nama toko ini sudah terdaftar.',
            'phone.required' => 'Isi nomor WhatsApp dulu.',
            'phone.regex' => 'Nomor WhatsApp minimal 8 angka.',
        ]);

        $user = DB::transaction(function () use ($data): User {
            $partner = Partner::create([
                'level_id' => Level::query()->where('name', $data['level'])->valueOrFail('id'),
                'name' => $data['name'], 'owner_name' => $data['name'], 'phone' => '0'.ltrim($data['phone'], '0 '), 'address' => 'Belum diisi',
                'city' => $data['city'] ?? 'Belum diisi', 'province' => '', 'postal_code' => '',
                'status' => $data['level'] === 'Agen' ? PartnerStatus::Pending : PartnerStatus::Active, 'joined_at' => Clock::now(),
            ]);

            return User::create([
                'name' => $data['name'], 'email' => 'mitra-'.Str::lower(Str::ulid()).'@mitra.test', 'phone' => $partner->phone,
                'role' => Role::Reseller, 'partner_id' => $partner->id, 'password' => Str::password(32),
            ]);
        });

        Auth::login($user, remember: true);
        $request->session()->regenerate();

        return redirect()->route('toko.catalog')->with('toast', $data['level'] === 'Agen'
            ? ['title' => 'Pendaftaran Agen terkirim', 'desc' => 'Kamu bisa memesan setelah disetujui.']
            : ['title' => 'Selamat datang!', 'desc' => 'Harga Reseller sudah aktif.']);
    }
}
