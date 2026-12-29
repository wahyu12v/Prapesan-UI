<?php

namespace App\Http\Requests;

use App\Enums\OrderStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreOrderRequest extends FormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'mitra' => ['required', 'string', Rule::exists('partners', 'name')->where('status', 'Aktif')],
            'produk' => ['required', 'string', Rule::exists('products', 'name')->whereNull('deleted_at')->where('status', 'Aktif')],
            'qty' => ['required', 'integer', 'min:1', 'max:9999'],
            'status' => ['required', Rule::in([OrderStatus::AwaitingDeposit->value, OrderStatus::DepositPaid->value, OrderStatus::Paid->value])],
            'catatan' => ['nullable', 'string', 'max:500'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'mitra.exists' => 'Mitra tidak ditemukan. Pilih dari daftar yang muncul saat mengetik.',
            'produk.exists' => 'Produk tidak ditemukan. Pilih dari daftar yang muncul saat mengetik.',
            'qty.min' => 'Jumlah minimal 1 pcs.',
        ];
    }
}
