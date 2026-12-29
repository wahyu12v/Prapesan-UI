<?php

namespace App\Http\Controllers\Toko;

use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Models\Partner;
use App\Models\Product;
use App\Support\CartSummary;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class CartController extends Controller
{
    private const MAX_QTY = 9999;

    public function index(Request $request): View
    {
        return view('store.keranjang', ['cart' => CartSummary::for($this->partner($request))]);
    }

    public function store(Request $request): JsonResponse
    {
        $product = Product::query()->visible()->where('is_orderable', true)->where('slug', $request->string('product')->toString())->firstOrFail();
        $data = $request->validate([
            'color' => ['present', 'nullable', 'string', $product->colors === [] ? 'max:0' : Rule::in($product->colors)],
            'sizes' => ['required', 'array:'.implode(',', $product->sizes)],
            'sizes.*' => ['integer', 'min:0', 'max:'.self::MAX_QTY],
        ]);
        $added = array_filter(array_map(intval(...), $data['sizes']));

        if ($added === []) {
            throw ValidationException::withMessages(['sizes' => 'Isi jumlah dulu.']);
        }

        $item = $this->partner($request)->cartItems()->firstOrNew(['product_id' => $product->id, 'color' => $data['color'] ?? ''], ['sizes' => []]);
        $sizes = [];

        foreach ($product->sizes as $size) {
            $sizes[$size] = min(self::MAX_QTY, ($item->sizes[$size] ?? 0) + ($added[$size] ?? 0));
        }

        $item->fill(['sizes' => array_filter($sizes)])->save();
        $qty = array_sum($added);

        return response()->json([
            'title' => 'Masuk keranjang',
            'desc' => "{$product->name} · {$qty} pcs",
            'cart' => CartSummary::for($this->partner($request))->toArray(),
        ], 201);
    }

    public function update(Request $request, CartItem $cartItem): JsonResponse
    {
        $partner = $this->partner($request);
        abort_unless($cartItem->partner_id === $partner->id, 404);
        $data = $request->validate(['qty' => ['required', 'integer', 'min:0', 'max:'.self::MAX_QTY]]);

        $cartItem->load('product')->setQty((int) $data['qty']);
        $cartItem->save();

        return response()->json([
            'price' => rp($cartItem->subtotal($partner->level)),
            'variant' => view('store.partials.variant', ['item' => $cartItem])->render(),
            'cart' => CartSummary::for($partner)->toArray(),
        ]);
    }

    public function destroy(Request $request, CartItem $cartItem): JsonResponse
    {
        $partner = $this->partner($request);
        abort_unless($cartItem->partner_id === $partner->id, 404);
        $cartItem->load('product')->delete();

        return response()->json([
            'title' => 'Dihapus dari keranjang',
            'undo' => ['product' => $cartItem->product->slug, 'color' => $cartItem->color, 'sizes' => $cartItem->sizes],
            'cart' => CartSummary::for($partner)->toArray(),
        ]);
    }

    private function partner(Request $request): Partner
    {
        return $request->attributes->get('partner');
    }
}
