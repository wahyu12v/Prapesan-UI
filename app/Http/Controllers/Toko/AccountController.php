<?php

namespace App\Http\Controllers\Toko;

use App\Enums\OrderStatus;
use App\Http\Controllers\Controller;
use App\Models\Level;
use App\Models\Partner;
use App\Models\PoSession;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class AccountController extends Controller
{
    public function show(Request $request): View
    {
        $partner = $this->partner($request);
        $session = PoSession::currentlyOpen();

        return view('store.akun', [
            'session' => $session,
            'booked' => $session ? (int) $partner->orders()->whereBelongsTo($session)->where('status', '!=', OrderStatus::Cancelled)->sum('qty') : 0,
            'nextLevel' => Level::query()->where('discount', '>', $partner->level->discount)->orderBy('discount')->first(),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $partner = $this->partner($request);
        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:80', Rule::unique('partners')->ignore($partner)],
            'owner_name' => ['sometimes', 'required', 'string', 'max:80'],
            'phone' => ['sometimes', 'required', 'string', 'max:20', 'regex:/^[0-9 ]{9,}$/'],
            'address' => ['sometimes', 'required', 'string', 'max:200'],
            'city' => ['sometimes', 'required', 'string', 'max:80'],
            'province' => ['sometimes', 'required', 'string', 'max:80'],
            'postal_code' => ['sometimes', 'required', 'digits:5'],
        ], [
            'name.unique' => 'Nama toko ini sudah dipakai mitra lain.',
            'phone.regex' => 'Nomor HP hanya boleh angka, minimal 9 digit.',
            'postal_code.digits' => 'Kode pos harus 5 angka.',
        ]);
        $partner->update($data);

        return response()->json(['title' => isset($data['address']) ? 'Alamat disimpan' : 'Profil diperbarui']);
    }

    private function partner(Request $request): Partner
    {
        return $request->attributes->get('partner');
    }
}
