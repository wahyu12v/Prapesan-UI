<?php

namespace App\Http\Controllers\App;

use App\Enums\ProductStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\SaveProductRequest;
use App\Models\Level;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class ProductController extends Controller
{
    private const PER_PAGE = 10;

    /** Gambar contoh per kategori untuk produk baru, sampai unggah foto tersedia. */
    private const PLACEHOLDER_IMAGES = [
        'Gamis' => 'gamis-raya', 'Khimar' => 'khimar-aisyah', 'Hijab' => 'pashmina-voal', 'Set' => 'set-zahwa', 'Hampers' => 'hampers-nastar', 'Skincare' => 'serum-glow',
    ];

    public function index(Request $request): View
    {
        $statuses = array_filter(explode(',', $request->string('statuses')->toString()));

        return view('app.produk', [
            'products' => Product::query()->withCount('orderItems')
                ->when($request->string('q')->trim()->toString(), fn (Builder $query, string $term) => $query->search($term))
                ->when($request->string('kategori')->toString(), fn (Builder $query, string $category) => $query->where('category', $category))
                ->when($statuses !== [], fn (Builder $query) => $query->whereIn('status', $statuses))
                ->orderByRaw('case when sold > 0 then 0 else 1 end')->orderBy('id')->paginate(self::PER_PAGE)->withQueryString(),
            'total' => Product::query()->count(),
            'variants' => Product::query()->toBase()->get(['colors', 'sizes'])->sum(fn (object $row): int => max(1, count(json_decode($row->colors))) * count(json_decode($row->sizes))),
            'reseller' => Level::query()->where('name', 'Reseller')->first(),
        ]);
    }

    public function create(): View
    {
        return view('app.produk-form', [
            'product' => new Product(['name' => '', 'category' => 'Gamis', 'image' => 'gamis-raya', 'colors' => [], 'sizes' => ['All size'], 'size_surcharges' => [], 'price' => 0, 'discount_factor' => 1, 'weight' => 400, 'status' => ProductStatus::Active, 'is_orderable' => true]),
            'levels' => Level::query()->where('discount', '>', 0)->orderBy('discount')->get(),
        ]);
    }

    public function edit(Product $product): View
    {
        return view('app.produk-form', [
            'product' => $product,
            'levels' => Level::query()->where('discount', '>', 0)->orderBy('discount')->get(),
        ]);
    }

    public function store(SaveProductRequest $request): JsonResponse
    {
        $attributes = $request->productAttributes();
        $gamisBase = 239000;
        $product = Product::create($attributes + [
            'image' => self::PLACEHOLDER_IMAGES[$attributes['category']],
            'discount_factor' => min(1.25, round($attributes['price'] / $gamisBase, 3)),
            'quota' => 100,
        ]);

        return response()->json(['title' => "{$product->name} ditambahkan", 'redirect' => route('app.products.edit', $product)], 201);
    }

    public function update(SaveProductRequest $request, Product $product): JsonResponse
    {
        $product->update($request->productAttributes($product));

        return response()->json(['title' => 'Perubahan disimpan', 'desc' => $product->name, 'redirect' => route('app.products.edit', $product)]);
    }

    public function archive(Product $product): JsonResponse
    {
        $product->update(['status' => ProductStatus::Archived]);

        return response()->json(['title' => "{$product->name} diarsipkan", 'desc' => 'Tidak tampil di katalog mitra']);
    }

    public function destroy(Product $product): JsonResponse
    {
        $product->delete();

        return response()->json(['title' => "{$product->name} dihapus"]);
    }

    public function restore(Product $product): JsonResponse
    {
        $product->restore();

        return response()->json(['title' => "{$product->name} dikembalikan"]);
    }
}
