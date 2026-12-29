<?php

namespace App\View\Composers;

use App\Models\Invoice;
use App\Models\Partner;
use App\Models\Store;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\View\View;

class StoreLayoutComposer
{
    /**
     * Data header dan tabbar portal reseller.
     */
    public function compose(View $view): void
    {
        /** @var Partner $partner */
        $partner = request()->attributes->get('partner');

        $view->with([
            'store' => Store::current(),
            'partner' => $partner,
            'cartCount' => $partner->cartItems()->count(),
            'invoiceCount' => Invoice::query()->open()->whereHas('order', fn (Builder $order) => $order->whereBelongsTo($partner))->count(),
        ]);
    }
}
