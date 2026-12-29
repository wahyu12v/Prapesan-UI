<?php

namespace Tests\Feature;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStatus;
use App\Models\CartItem;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\PoSession;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StorefrontTest extends TestCase
{
    use RefreshDatabase;

    private Partner $partner;

    protected function setUp(): void
    {
        parent::setUp();
        Store::factory()->create();
        $this->partner = Partner::factory()->create();
        $this->actingAs(User::factory()->reseller($this->partner)->create());
    }

    public function test_adding_the_same_variant_twice_merges_the_quantity(): void
    {
        $product = Product::factory()->create();
        $payload = ['product' => $product->slug, 'color' => 'Sage', 'sizes' => ['M' => 2, 'XL' => 1]];

        $this->postJson(route('toko.cart.store'), $payload)->assertCreated();
        $this->postJson(route('toko.cart.store'), $payload)->assertCreated()->assertJsonPath('cart.qty', 6)->assertJsonPath('cart.subtotal', 'Rp 1.310.000');

        $this->assertSame(['M' => 4, 'XL' => 2], CartItem::query()->sole()->sizes);
    }

    public function test_unknown_color_or_size_is_rejected(): void
    {
        $product = Product::factory()->create();

        $this->postJson(route('toko.cart.store'), ['product' => $product->slug, 'color' => 'Pelangi', 'sizes' => ['M' => 1]])->assertUnprocessable();
        $this->postJson(route('toko.cart.store'), ['product' => $product->slug, 'color' => 'Sage', 'sizes' => ['XXXL' => 1]])->assertUnprocessable();
    }

    public function test_cart_quantity_can_be_changed_and_items_removed(): void
    {
        $item = $this->cartItem(['M' => 6]);

        $this->patchJson(route('toko.cart.update', $item), ['qty' => 12])->assertOk()->assertJsonPath('cart.discount', '− Rp 60.000');
        $this->deleteJson(route('toko.cart.destroy', $item))->assertOk()->assertJsonPath('cart.count', 0);
    }

    public function test_a_partner_cannot_touch_another_partners_cart_or_invoice(): void
    {
        $item = CartItem::factory()->create();
        $invoice = Invoice::factory()->create();

        $this->patchJson(route('toko.cart.update', $item), ['qty' => 1])->assertNotFound();
        $this->deleteJson(route('toko.cart.destroy', $item))->assertNotFound();
        $this->get(route('toko.payment', $invoice))->assertNotFound();
        $this->postJson(route('toko.payment.store', $invoice))->assertNotFound();
    }

    public function test_checkout_creates_an_order_and_paying_the_deposit_confirms_it(): void
    {
        PoSession::factory()->create();
        $this->cartItem(['M' => 12]);

        $this->postJson(route('toko.checkout.store'), ['kirim' => 'JNE Reguler', 'catatan' => 'Pisahkan per ukuran'])->assertCreated();

        $order = Order::query()->sole();
        $invoice = $order->invoices()->sole();
        $this->assertSame(12 * 210000 + 72000, $order->total);
        $this->assertSame(12 * 210000 / 2, $invoice->amount);
        $this->assertDatabaseEmpty('cart_items');

        $this->postJson(route('toko.payment.store', $invoice))->assertOk()->assertJsonPath('redirect', route('toko.success', $invoice));
        $this->assertSame(OrderStatus::DepositPaid, $order->refresh()->status);
    }

    public function test_checkout_enforces_the_level_minimum_and_an_open_session(): void
    {
        $this->cartItem(['M' => 5]);

        $this->postJson(route('toko.checkout.store'), ['kirim' => 'JNE Reguler'])->assertUnprocessable()->assertJsonValidationErrors(['cart' => 'PO sedang ditutup']);

        PoSession::factory()->create();
        $this->postJson(route('toko.checkout.store'), ['kirim' => 'JNE Reguler'])->assertUnprocessable()->assertJsonValidationErrors(['cart' => 'Tambah 1 pcs lagi']);
    }

    public function test_pending_partner_cannot_check_out(): void
    {
        PoSession::factory()->create();
        $this->partner->update(['status' => 'Menunggu']);
        $this->cartItem(['M' => 6]);

        $this->postJson(route('toko.checkout.store'), ['kirim' => 'JNE Reguler'])->assertUnprocessable();
    }

    public function test_simulated_payment_is_refused_outside_demo_mode(): void
    {
        config(['prapesan.demo' => false]);
        $invoice = Invoice::factory()->for(Order::factory()->for($this->partner))->create();

        $this->postJson(route('toko.payment.store', $invoice))->assertForbidden();

        $this->assertSame(InvoiceStatus::Unpaid, $invoice->refresh()->status);
    }

    public function test_partner_can_update_the_shipping_address(): void
    {
        $this->patchJson(route('toko.account.update'), ['address' => 'Jl. Baru 1', 'city' => 'Garut', 'province' => 'Jawa Barat', 'postal_code' => '44111', 'phone' => '0857 1111 2222'])->assertOk();

        $this->assertSame('Garut', $this->partner->refresh()->city);
    }

    /**
     * @param  array<string, int>  $sizes
     */
    private function cartItem(array $sizes): CartItem
    {
        return CartItem::factory()->for($this->partner)->for(Product::factory())->create(['color' => 'Sage', 'sizes' => $sizes]);
    }
}
