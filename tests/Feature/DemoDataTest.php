<?php

namespace Tests\Feature;

use App\Enums\OrderStatus;
use App\Enums\Role;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Partner;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DemoDataTest extends TestCase
{
    use RefreshDatabase;

    protected function afterRefreshingDatabase(): void
    {
        $this->seed();
    }

    public function test_seeder_creates_a_thousand_products_partners_accounts_and_orders(): void
    {
        $this->assertSame(1000, Product::query()->count());
        $this->assertSame(1000, Partner::query()->count());
        $this->assertSame(1000, User::query()->where('role', Role::Reseller)->count());
        $this->assertSame(1000, Order::query()->count());
    }

    public function test_seeded_orders_add_up(): void
    {
        $this->assertSame(0, Order::query()->whereRaw('total != subtotal - discount + shipping_cost')->count());
        $this->assertSame((int) Order::query()->sum('qty'), (int) OrderItem::query()->sum('qty'));
        $this->assertSame(0, Product::query()->whereColumn('sold', '>', 'quota')->count());

        $paid = Order::query()->where('status', OrderStatus::Paid);
        $this->assertSame((int) $paid->sum('total'), (int) Invoice::query()->whereIn('order_id', $paid->select('id'))->sum('amount'));
    }
}
