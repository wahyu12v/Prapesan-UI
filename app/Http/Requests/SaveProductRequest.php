<?php

namespace App\Http\Requests;

use App\Enums\ProductStatus;
use App\Models\Product;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class SaveProductRequest extends FormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'category' => ['required', Rule::in(Product::CATEGORIES)],
            'weight' => ['required', 'integer', 'min:1', 'max:50000'],
            'description' => ['nullable', 'string', 'max:2000'],
            'colors' => ['present', 'array', 'max:30'],
            'colors.*' => ['string', 'max:40', 'distinct'],
            'sizes' => ['required', 'array', 'min:1', 'max:20'],
            'sizes.*' => ['string', 'max:40', 'distinct'],
            'prices' => ['required', 'array'],
            'prices.*' => ['required', 'integer', 'min:1000', 'max:100000000'],
            'visible' => ['required', 'boolean'],
            'is_orderable' => ['required', 'boolean'],
            'is_new' => ['required', 'boolean'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Nama produk belum diisi.',
            'weight.min' => 'Berat minimal 1 gram.',
            'sizes.required' => 'Minimal satu ukuran.',
            'prices.*.required' => 'Harga eceran setiap ukuran harus diisi.',
            'prices.*.min' => 'Harga eceran minimal Rp 1.000.',
        ];
    }

    /**
     * @return list<callable>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                foreach ($this->input('sizes', []) as $size) {
                    if (is_string($size) && ! isset($this->input('prices', [])[$size])) {
                        $validator->errors()->add('prices', "Harga eceran ukuran {$size} belum diisi.");
                    }
                }
            },
        ];
    }

    /**
     * Ubah isian form menjadi kolom produk. Harga ukuran termurah jadi harga dasar, sisanya jadi tambahan harga.
     *
     * @return array<string, mixed>
     */
    public function productAttributes(?Product $product = null): array
    {
        $data = $this->validated();
        $prices = array_map(intval(...), array_intersect_key($data['prices'], array_flip($data['sizes'])));
        $base = min($prices);
        $colors = array_values($data['colors']);
        $sizes = array_values($data['sizes']);

        return [
            'slug' => $product?->slug ?? $this->uniqueSlug($data['name']),
            'name' => $data['name'],
            'category' => $data['category'],
            'weight' => $data['weight'],
            'description' => $data['description'] ?? '',
            'colors' => $colors,
            'sizes' => $sizes,
            'price' => $base,
            'size_surcharges' => array_filter(array_map(fn (int $price): int => $price - $base, $prices)),
            'variant_label' => $colors === [] ? count($sizes).' varian' : count($colors).' warna'.(count($sizes) > 1 ? ' × '.count($sizes).' ukuran' : ''),
            'status' => $data['visible'] ? ProductStatus::Active : ($product?->status === ProductStatus::Archived ? ProductStatus::Archived : ProductStatus::Draft),
            'is_orderable' => $data['is_orderable'],
            'is_new' => $data['is_new'],
        ];
    }

    private function uniqueSlug(string $name): string
    {
        $slug = Str::slug($name) ?: 'produk';

        return Product::withTrashed()->where('slug', $slug)->exists() || $slug === 'baru' ? $slug.'-'.Str::lower(Str::random(5)) : $slug;
    }
}
