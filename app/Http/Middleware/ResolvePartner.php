<?php

namespace App\Http\Middleware;

use App\Models\Partner;
use App\Models\Store;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class ResolvePartner
{
    public const DEMO_PARTNER = 'Nisa Collection';

    /**
     * Tentukan mitra yang sedang belanja. Pada mode demo, pengunjung selain reseller melihat toko sebagai mitra contoh.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $partner = $request->user()?->partner()->with('level')->first();

        if (! $partner && config('prapesan.demo')) {
            $partner = Partner::query()->with('level')->where('name', self::DEMO_PARTNER)->first();
        }

        if (! $partner) {
            abort_if($request->expectsJson(), 403, 'Masuk sebagai mitra dulu.');

            return redirect()->route('toko.join');
        }

        $request->attributes->set('partner', $partner);
        $store = Store::current();
        View::share(['partner' => $partner, 'storeName' => $store->name, 'storeWhatsapp' => $store->whatsapp]);

        return $next($request);
    }
}
