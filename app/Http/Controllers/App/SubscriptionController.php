<?php

namespace App\Http\Controllers\App;

use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Support\Clock;
use App\Support\Sales;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class SubscriptionController extends Controller
{
    private const BASE_FEE = 249000;

    private const MAX_FEE = 749000;

    public function show(Sales $sales): View
    {
        $now = Clock::now();
        $revenue = $sales->between($now->copy()->startOfMonth(), $now)['revenue'];
        $usage = self::BASE_FEE + (int) round($revenue * 0.003);

        return view('app.langganan', [
            'store' => Store::current(),
            'now' => $now,
            'revenue' => $revenue,
            'usage' => $usage,
            'bill' => min($usage, self::MAX_FEE),
            'baseFee' => self::BASE_FEE,
            'maxFee' => self::MAX_FEE,
        ]);
    }

    public function activate(Request $request): JsonResponse
    {
        $data = $request->validate([
            'period' => ['required', Rule::in(['Bulanan', 'Tahunan'])],
            'method' => ['required', Rule::in(['QRIS', 'VA BCA', 'VA Mandiri', 'Kartu kredit'])],
        ]);
        Store::current()->update(['plan_period' => $data['period'], 'plan_method' => $data['method']]);

        return response()->json(['title' => 'Paket Usaha aktif', 'desc' => 'Pembayaran '.strtolower($data['period'])." via {$data['method']} berhasil"]);
    }

    /**
     * Simpan nama metode dan empat angka terakhir saja, tidak pernah nomor lengkap.
     */
    public function billingMethod(Request $request): JsonResponse
    {
        $data = $request->validate([
            'type' => ['required', Rule::in(['Kartu Visa', 'Kartu Mastercard', 'GoPay', 'OVO'])],
            'last_four' => ['required', 'digits:4'],
        ], ['last_four.digits' => 'Isi 4 angka terakhir saja.']);
        Store::current()->update(['billing_method' => "{$data['type']} •••• {$data['last_four']}"]);

        return response()->json(['title' => 'Metode bayar tersimpan']);
    }
}
