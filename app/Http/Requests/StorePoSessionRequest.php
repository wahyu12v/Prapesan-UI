<?php

namespace App\Http\Requests;

use App\Enums\PoSessionStatus;
use App\Models\Product;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StorePoSessionRequest extends FormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:80'],
            'code' => ['required', 'string', 'max:40', 'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/', Rule::notIn(['baru']), Rule::unique('po_sessions')->ignore($this->route('poSession'))],
            'opens_at' => ['required', 'date'],
            'closes_at' => ['required', 'date', 'after:opens_at'],
            'ready_at' => ['required', 'date', 'after:closes_at'],
            'status' => ['required', $this->isMethod('PUT') ? Rule::enum(PoSessionStatus::class) : Rule::in([PoSessionStatus::Scheduled->value, PoSessionStatus::Draft->value])],
            'deposit_percent' => ['required', 'integer', 'min:1', 'max:100'],
            'deposit_hours' => ['required', 'integer', 'min:1', 'max:720'],
            'settlement_days' => ['required', 'integer', 'min:0', 'max:60'],
            'products' => ['required', 'array', 'min:1', 'max:100'],
            'products.*.slug' => ['required', 'distinct', Rule::exists(Product::class, 'slug')->whereNull('deleted_at')],
            'products.*.quota' => ['required', 'integer', 'min:1', 'max:100000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Nama sesi belum diisi.',
            'code.required' => 'Kode link belum diisi.',
            'code.regex' => 'Kode link hanya boleh huruf kecil, angka, dan tanda hubung.',
            'code.unique' => 'Kode link ini sudah dipakai sesi lain.',
            'code.not_in' => 'Kode link ini tidak bisa dipakai.',
            'closes_at.after' => 'Waktu tutup harus setelah waktu buka.',
            'ready_at.after' => 'Estimasi ready harus setelah PO ditutup.',
            'products.required' => 'Pilih minimal satu produk.',
            'products.*.quota.min' => 'Kuota setiap produk minimal 1 pcs.',
        ];
    }
}
