<?php

namespace Tests\Feature;

use App\Enums\InvoiceStatus;
use App\Enums\OrderStatus;
use App\Enums\Role;
use App\Models\Invoice;
use App\Models\Order;
use App\Models\Partner;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PageRenderingTest extends TestCase
{
    use RefreshDatabase;

    protected function afterRefreshingDatabase(): void
    {
        $this->seed();
    }

    public function test_public_pages_render(): void
    {
        foreach (['home', 'fitur', 'harga', 'demo', 'bantuan', 'privasi', 'syarat', 'sitemap', 'styleguide', 'login', 'register', 'password.request', 'verification', 'onboarding.profil', 'onboarding.produk', 'onboarding.harga', 'onboarding.mitra', 'onboarding.selesai', 'toko.join'] as $name) {
            $this->get(route($name))->assertOk();
        }
    }

    public function test_every_dashboard_page_renders_for_the_owner(): void
    {
        $this->actingAs($this->owner());

        foreach (['dashboard', 'search', 'orders.index', 'invoices.index', 'partners.index', 'products.index', 'products.create', 'products.empty', 'levels.index', 'sessions.index', 'sessions.create', 'rekap', 'reports', 'subscription', 'settings', 'team', 'loading'] as $name) {
            $this->get(route("app.{$name}"))->assertOk();
        }

        foreach (['lebaran-2', 'hampers', 'syawal', 'khimar-januari'] as $code) {
            $this->get(route('app.sessions.show', $code))->assertOk();
            $this->get(route('app.sessions.edit', $code))->assertOk();
        }

        $this->get(route('app.products.edit', 'gamis-alesha'))->assertOk()->assertSee('Gamis Alesha');
        $this->get(route('app.partners.show', Partner::query()->where('name', 'Nisa Collection')->sole()))->assertOk()->assertSee('Nisa Collection');
    }

    public function test_account_links_live_in_the_sidebar(): void
    {
        $this->actingAs($this->owner())->get(route('app.team'))
            ->assertSeeInOrder(['class="sidebar"', 'Profil &amp; pengaturan', 'Tim &amp; akses', 'Langganan', 'Lihat toko', 'Bantuan', route('logout'), 'Keluar', 'class="topbar"'], false);

        $this->actingAs(User::factory()->role(Role::Warehouse)->create())->get(route('app.rekap'))
            ->assertOk()
            ->assertSee('Keluar')
            ->assertDontSee('Tim & akses')
            ->assertDontSee('Langganan');
    }

    public function test_order_detail_renders_for_every_status(): void
    {
        $this->actingAs($this->owner());

        foreach (OrderStatus::cases() as $status) {
            $order = Order::query()->where('status', $status)->firstOrFail();
            $this->get(route('app.orders.show', $order))->assertOk()->assertSee($order->number);
        }
    }

    public function test_store_pages_render_for_a_reseller(): void
    {
        $partner = Partner::query()->where('name', 'Nisa Collection')->sole();
        $this->actingAs($partner->user);

        foreach (['catalog', 'cart', 'checkout', 'orders', 'invoices', 'notifications', 'account'] as $name) {
            $this->get(route("toko.{$name}"))->assertOk();
        }

        $this->get(route('toko.product', 'gamis-alesha'))->assertOk()->assertSee('Rp 215.000');
        $this->get(route('toko.payment', $partner->invoices()->where('invoices.status', InvoiceStatus::Unpaid)->firstOrFail()))->assertOk();
        $this->get(route('toko.success', $partner->invoices()->where('invoices.status', InvoiceStatus::Paid)->firstOrFail()))->assertOk();
    }

    public function test_lists_can_be_searched_filtered_and_paged(): void
    {
        $this->actingAs($this->owner());

        $this->get(route('app.products.index', ['page' => 100]))->assertOk()->assertSee('dari 1.000');
        $this->get(route('app.orders.index', ['q' => 'Toko Zahwa']))->assertSee('Toko Zahwa')->assertDontSee('Butik Mawar</span>', false);
        $this->get(route('app.invoices.index', ['status' => 'Lunas']))->assertViewHas('invoices', fn ($invoices): bool => $invoices->every(fn (Invoice $invoice): bool => $invoice->status === InvoiceStatus::Paid));
        $this->get(route('app.partners.index', ['q' => 'tidak-mungkin-ada']))->assertSee('Tidak ada data yang cocok');
        $this->get(route('app.search', ['q' => 'Alesha']))->assertSee('Gamis Alesha');
    }

    public function test_exports_contain_all_rows(): void
    {
        $this->actingAs($this->owner());

        $this->assertSame(1001, substr_count($this->get(route('app.orders.export'))->assertOk()->streamedContent(), "\n"));
        $this->assertSame(1001, substr_count($this->get(route('app.partners.export'))->assertOk()->streamedContent(), "\n"));
    }

    private function owner(): User
    {
        return User::query()->where('role', Role::Owner)->sole();
    }
}
