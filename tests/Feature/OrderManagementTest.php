<?php

namespace Tests\Feature;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStage;
use App\Enums\OrderStatus;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\PoSession;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OrderManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->actingAs(User::factory()->create());
    }

    public function test_confirming_a_deposit_creates_the_settlement_invoice(): void
    {
        $order = Order::factory()->create(['status' => OrderStatus::ProofReview]);
        $deposit = Invoice::factory()->for($order)->create(['status' => InvoiceStatus::ProofReview]);

        $this->postJson(route('app.orders.confirm', $order))->assertOk();

        $this->assertSame(OrderStatus::DepositPaid, $order->refresh()->status);
        $this->assertSame(OrderStage::Production, $order->stage);
        $this->assertSame(InvoiceStatus::Paid, $deposit->refresh()->status);
        $this->assertDatabaseHas('invoices', ['order_id' => $order->id, 'type' => 'Pelunasan', 'amount' => 1338000 - 645000, 'status' => InvoiceStatus::Scheduled]);
    }

    public function test_a_confirmed_order_cannot_be_confirmed_again(): void
    {
        $order = Order::factory()->create(['status' => OrderStatus::DepositPaid]);

        $this->postJson(route('app.orders.confirm', $order))->assertConflict();
    }

    public function test_rejecting_a_proof_returns_the_order_to_awaiting_deposit(): void
    {
        $order = Order::factory()->create(['status' => OrderStatus::ProofReview]);
        $deposit = Invoice::factory()->for($order)->create(['status' => InvoiceStatus::ProofReview]);

        $this->postJson(route('app.orders.reject', $order), ['alasan' => 'Nominal tidak sesuai'])->assertOk();

        $this->assertSame(OrderStatus::AwaitingDeposit, $order->refresh()->status);
        $this->assertSame('Nominal tidak sesuai', $order->rejection_reason);
        $this->assertSame(InvoiceStatus::Unpaid, $deposit->refresh()->status);
    }

    public function test_paying_the_settlement_marks_the_order_as_paid(): void
    {
        $order = Order::factory()->create(['status' => OrderStatus::DepositPaid]);
        $settlement = Invoice::factory()->for($order)->create(['type' => Invoice::SETTLEMENT]);

        $this->postJson(route('app.invoices.pay', $settlement), ['method' => 'Tunai'])->assertOk();
        $this->postJson(route('app.invoices.pay', $settlement), ['method' => 'Tunai'])->assertConflict();

        $this->assertSame(OrderStatus::Paid, $order->refresh()->status);
    }

    public function test_manual_order_uses_the_partner_price_and_reserves_quota(): void
    {
        PoSession::factory()->create();
        $partner = Partner::factory()->create();
        $product = Product::factory()->create();

        $this->postJson(route('app.orders.store'), ['mitra' => $partner->name, 'produk' => $product->name, 'qty' => 12, 'status' => 'Menunggu DP'])->assertCreated();

        $order = Order::query()->sole();
        $this->assertSame(12 * 215000, $order->subtotal);
        $this->assertSame(12 * 5000, $order->discount);
        $this->assertSame(12, $product->refresh()->sold);
    }

    public function test_manual_order_is_refused_when_quota_runs_out(): void
    {
        PoSession::factory()->create();
        $product = Product::factory()->create(['quota' => 10, 'sold' => 5]);

        $this->postJson(route('app.orders.store'), ['mitra' => Partner::factory()->create()->name, 'produk' => $product->name, 'qty' => 6, 'status' => 'Menunggu DP'])->assertUnprocessable();

        $this->assertDatabaseEmpty('orders');
        $this->assertSame(5, $product->refresh()->sold);
    }
}
