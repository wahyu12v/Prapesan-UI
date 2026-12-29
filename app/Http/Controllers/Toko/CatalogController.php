<?php

namespace App\Http\Controllers\Toko;

use App\Enums\ProductStatus;
use App\Http\Controllers\Controller;
use App\Models\PoSession;
use App\Models\Product;
use App\Support\Clock;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\View\View;

class CatalogController extends Controller
{
    private const PER_PAGE = 24;

    public function index(Request $request): View
    {
        $session = PoSession::currentlyOpen();
        $featured = $session?->products()->pluck('products.id') ?? collect();

        return view('store.index', [
            'session' => $session,
            'featured' => $featured->flip(),
            'secondsLeft' => $session ? max(0, (int) Clock::now()->diffInSeconds($session->closes_at)) : 0,
            'products' => Product::query()->visible()->where('is_orderable', true)
                ->when($request->string('q')->trim()->toString(), fn (Builder $query, string $term) => $query->search($term))
                ->when($request->string('kategori')->toString(), fn (Builder $query, string $category) => $query->where('category', $category))
                ->when($featured->isNotEmpty(), fn (Builder $query) => $query->orderByRaw('case when id in ('.$featured->map(fn (): string => '?')->implode(',').') then 0 else 1 end', $featured->all()))
                ->orderBy('id')->paginate(self::PER_PAGE)->withQueryString(),
        ]);
    }

    public function show(Product $product): View
    {
        abort_unless($product->status === ProductStatus::Active, 404);

        return view('store.produk', [
            'product' => $product,
            'session' => PoSession::currentlyOpen(),
            'gallery' => Product::query()->visible()->where('image', '!=', $product->image)->groupBy('image')->orderByRaw('max(category = ?) desc', [$product->category])->orderBy('image')->limit(3)->pluck('image')->prepend($product->image),
        ]);
    }
}
