<?php

namespace App\Http\Controllers\App;

use App\Http\Controllers\Controller;
use App\Models\Store;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class SettingsController extends Controller
{
    public function edit(): View
    {
        return view('app.pengaturan', ['store' => Store::current()]);
    }

    public function update(Request $request): JsonResponse
    {
        $store = Store::current();
        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:80'],
            'slug' => ['sometimes', 'required', 'string', 'max:40', 'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/', Rule::unique('stores')->ignore($store)],
            'whatsapp' => ['sometimes', 'required', 'string', 'max:20', 'regex:/^[0-9 ]+$/'],
            'city' => ['sometimes', 'required', 'string', 'max:80'],
            'description' => ['nullable', 'string', 'max:500'],
            'deposit_percent' => ['sometimes', 'required', 'integer', 'min:1', 'max:100'],
            'deposit_hours' => ['sometimes', 'required', 'integer', 'min:1', 'max:720'],
            'settlement_days' => ['sometimes', 'required', 'integer', 'min:0', 'max:60'],
            'payment_channels' => ['sometimes', 'array:va,qris,transfer'],
            'payment_channels.*' => ['boolean'],
            'logo' => ['sometimes', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ], [
            'slug.regex' => 'Alamat toko hanya boleh huruf kecil, angka, dan tanda hubung.',
            'whatsapp.regex' => 'Nomor WhatsApp hanya boleh angka.',
            'logo.image' => 'Pilih file gambar (JPG, PNG, atau WebP).',
            'logo.max' => 'Ukuran logo maksimal 2 MB.',
        ]);

        if ($request->hasFile('logo')) {
            $previous = $store->logo_path;
            $data['logo_path'] = $request->file('logo')->store('logo', 'public');

            if ($previous) {
                Storage::disk('public')->delete($previous);
            }
        }

        $store->update(Arr::except($data, 'logo'));

        return response()->json(['title' => $request->hasFile('logo') ? 'Logo diperbarui' : 'Pengaturan disimpan', 'logo' => $store->logoUrl()]);
    }

    /**
     * Kembalikan seluruh isi database ke data contoh. Hanya tersedia pada mode demo.
     */
    public function reset(Request $request): JsonResponse
    {
        abort_unless(config('prapesan.demo'), 404);

        Artisan::call('migrate:fresh', ['--seed' => true, '--force' => true]);
        $request->session()->flash('toast', ['title' => 'Data demo dikembalikan ke awal', 'tone' => 'light']);

        return response()->json(['title' => 'Data demo dikembalikan ke awal']);
    }
}
