<?php

namespace App\Http\Controllers\App;

use App\Enums\PartnerStatus;
use App\Http\Controllers\Controller;
use App\Models\Level;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class LevelController extends Controller
{
    public function index(): View
    {
        return view('app.level-harga', [
            'levels' => Level::query()->withCount(['partners' => fn ($partners) => $partners->where('status', PartnerStatus::Active)])->orderByDesc('discount')->orderBy('id')->get(),
            'sample' => $this->sampleProduct(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $level = Level::create($this->validated($request));

        return response()->json(['title' => "Level {$level->name} ditambahkan", 'desc' => $this->sampleLabel($level)], 201);
    }

    public function update(Request $request, Level $level): JsonResponse
    {
        $level->update($this->validated($request, $level));

        return response()->json(['title' => "Level {$level->name} diperbarui", 'desc' => $this->sampleLabel($level)]);
    }

    /**
     * @return array{name: string, discount: int, min_qty: int}
     */
    private function validated(Request $request, ?Level $level = null): array
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:40', Rule::unique('levels')->ignore($level)],
            'discount' => ['required', 'integer', 'min:0', 'max:'.(($this->sampleProduct()?->price ?? 239000) - 1)],
            'min_qty' => ['nullable', 'integer', 'min:0', 'max:9999'],
        ], [
            'name.unique' => 'Nama level ini sudah ada.',
            'discount.max' => 'Potongan terlalu besar dibanding harga eceran.',
        ]);

        return ['name' => $data['name'], 'discount' => (int) $data['discount'], 'min_qty' => (int) ($data['min_qty'] ?? 0)];
    }

    /** Produk acuan (faktor potongan 1) untuk pratinjau harga. */
    private function sampleProduct(): ?Product
    {
        return Product::withTrashed()->where('discount_factor', 1)->orderBy('id')->first();
    }

    private function sampleLabel(Level $level): string
    {
        $product = $this->sampleProduct();

        return $product ? "Harga {$product->name} jadi ".rp($product->priceFor($level)) : '';
    }
}
