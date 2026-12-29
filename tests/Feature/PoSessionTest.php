<?php

namespace Tests\Feature;

use App\Enums\OrderStatus;
use App\Enums\PoSessionStatus;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\PoSession;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PoSessionTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Store::factory()->create();
        $this->actingAs(User::factory()->create());
    }

    public function test_session_is_scheduled_with_its_products(): void
    {
        $product = Product::factory()->create();

        $this->postJson(route('app.sessions.store'), $this->payload($product, 150))->assertCreated();

        $session = PoSession::query()->sole();
        $this->assertSame(PoSessionStatus::Scheduled, $session->status);
        $this->assertSame(150, (int) $session->products()->sole()->pivot->quota);
    }

    public function test_session_must_close_after_it_opens(): void
    {
        $payload = ['closes_at' => '2027-03-31 08:00'] + $this->payload(Product::factory()->create(), 100);

        $this->postJson(route('app.sessions.store'), $payload)->assertUnprocessable()->assertJsonValidationErrors('closes_at');
    }

    public function test_edited_quota_cannot_drop_below_booked_items(): void
    {
        [$session, $product] = $this->sessionWithOrder(OrderStatus::DepositPaid);
        $payload = ['code' => $session->code, 'status' => 'Dibuka'];

        $this->putJson(route('app.sessions.update', $session), $payload + $this->payload($product, 5))->assertUnprocessable();
        $this->putJson(route('app.sessions.update', $session), $payload + $this->payload($product, 80))->assertOk();

        $this->assertSame('Koleksi Uji', $session->refresh()->name);
        $this->assertSame(80, (int) $session->products()->sole()->pivot->quota);
    }

    public function test_closing_a_session_cancels_unpaid_orders_and_releases_quota(): void
    {
        [$session, $product, $order] = $this->sessionWithOrder(OrderStatus::AwaitingDeposit);
        Invoice::factory()->for($order)->create();

        $this->postJson(route('app.sessions.close', $session))->assertOk();

        $this->assertSame(PoSessionStatus::Closed, $session->refresh()->status);
        $this->assertSame(OrderStatus::Cancelled, $order->refresh()->status);
        $this->assertSame(0, $product->refresh()->sold);
    }

    public function test_booked_product_cannot_be_removed_from_the_session(): void
    {
        [$session, $product] = $this->sessionWithOrder(OrderStatus::DepositPaid);

        $this->deleteJson(route('app.sessions.products.destroy', [$session, $product]))->assertUnprocessable();
    }

    /**
     * @return array{PoSession, Product, Order}
     */
    private function sessionWithOrder(OrderStatus $status): array
    {
        $session = PoSession::factory()->create();
        $product = Product::factory()->create(['sold' => 6]);
        $session->products()->attach($product, ['quota' => 100]);
        $order = Order::factory()->for($session)->create(['status' => $status]);
        OrderItem::factory()->for($order)->for($product)->create();

        return [$session, $product, $order];
    }

    /**
     * @return array<string, mixed>
     */
    private function payload(Product $product, int $quota): array
    {
        return [
            'name' => 'Koleksi Uji', 'code' => 'koleksi-uji', 'opens_at' => '2027-04-01 08:00', 'closes_at' => '2027-04-10 23:59', 'ready_at' => '2027-04-30', 'status' => 'Dijadwalkan',
            'deposit_percent' => 50, 'deposit_hours' => 24, 'settlement_days' => 3, 'products' => [['slug' => $product->slug, 'quota' => $quota]],
        ];
    }
}
