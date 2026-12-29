<?php

namespace App\Support;

use App\Models\CartItem;
use App\Models\Partner;
use App\Models\PoSession;
use App\Models\Store;
use Illuminate\Support\Collection;

readonly class CartSummary
{
    /**
     * @param  Collection<int, CartItem>  $items
     */
    private function __construct(public Collection $items, public int $qty, public int $subtotal, public int $discount, public int $depositPercent) {}

    public static function for(Partner $partner): self
    {
        $items = $partner->cartItems()->with('product')->oldest('id')->get()->filter(fn (CartItem $item): bool => $item->product !== null)->values();

        return new self(
            $items,
            $items->sum(fn (CartItem $item): int => $item->qty()),
            $items->sum(fn (CartItem $item): int => $item->subtotal($partner->level)),
            $items->sum(fn (CartItem $item): int => $item->bulkDiscount()),
            PoSession::currentlyOpen()?->deposit_percent ?? Store::current()->deposit_percent,
        );
    }

    public function total(): int
    {
        return $this->subtotal - $this->discount;
    }

    public function deposit(): int
    {
        return (int) round($this->total() * $this->depositPercent / 100);
    }

    /**
     * @return array{qty: int, count: int, subtotal: string, discount: string, total: string, deposit: string}
     */
    public function toArray(): array
    {
        return [
            'qty' => $this->qty,
            'count' => $this->items->count(),
            'subtotal' => rp($this->subtotal),
            'discount' => $this->discount ? '− '.rp($this->discount) : rp(0),
            'total' => rp($this->total()),
            'deposit' => rp($this->deposit()),
        ];
    }
}
