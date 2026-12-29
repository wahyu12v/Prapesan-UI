<?php

namespace Tests\Feature;

use App\Enums\PartnerStatus;
use App\Enums\Role;
use App\Models\Level;
use App\Models\Partner;
use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Store::factory()->create();
    }

    public function test_user_can_log_in_with_email_and_password(): void
    {
        $user = User::factory()->create();

        $this->post(route('login.store'), ['email' => $user->email, 'password' => 'password'])->assertRedirect(route('app.dashboard'));

        $this->assertAuthenticatedAs($user);
    }

    public function test_wrong_password_is_rejected(): void
    {
        $user = User::factory()->create();

        $this->post(route('login.store'), ['email' => $user->email, 'password' => 'salah'])->assertSessionHasErrors(['email' => 'Email atau kata sandi salah.']);

        $this->assertGuest();
    }

    public function test_demo_buttons_log_in_as_the_chosen_role(): void
    {
        $owner = User::factory()->role(Role::Owner)->create();
        $admin = User::factory()->role(Role::Admin)->create();

        $this->post(route('login.demo', 'owner'));
        $this->assertAuthenticatedAs($owner);

        $this->post(route('login.demo', 'admin'));
        $this->assertAuthenticatedAs($admin);
    }

    public function test_demo_login_is_unavailable_outside_demo_mode(): void
    {
        User::factory()->create();
        config(['prapesan.demo' => false]);

        $this->get(route('login'))->assertOk()->assertDontSee('Masuk cepat dengan data demo');
        $this->post(route('login.demo', 'owner'))->assertNotFound();
        $this->assertGuest();
    }

    public function test_guests_are_sent_to_the_login_page(): void
    {
        $this->get(route('app.orders.index'))->assertRedirect(route('login'));
    }

    public function test_admin_cannot_open_owner_pages_or_see_revenue(): void
    {
        $this->actingAs(User::factory()->role(Role::Admin)->create());

        $this->get(route('app.reports'))->assertRedirect(route('app.dashboard'));
        $this->get(route('app.subscription'))->assertRedirect(route('app.dashboard'));
        $this->postJson(route('app.team.store'), [])->assertForbidden();
        $this->get(route('app.dashboard'))->assertOk()->assertDontSee('Omzet bulan ini');
    }

    public function test_warehouse_only_reaches_the_production_recap(): void
    {
        $this->actingAs(User::factory()->role(Role::Warehouse)->create());

        $this->get(route('app.rekap'))->assertOk();
        $this->get(route('app.orders.index'))->assertRedirect(route('app.rekap'));
    }

    public function test_reseller_cannot_open_the_dashboard(): void
    {
        $this->actingAs(User::factory()->reseller()->create());

        $this->get(route('app.dashboard'))->assertRedirect(route('toko.catalog'));
    }

    public function test_new_reseller_is_active_and_new_agent_waits_for_approval(): void
    {
        Level::factory()->create(['name' => 'Reseller']);
        Level::factory()->create(['name' => 'Agen']);

        $this->post(route('toko.join.store'), ['name' => 'Toko Baru', 'phone' => '857 1234 9988', 'city' => 'Bandung', 'level' => 'Reseller'])->assertRedirect(route('toko.catalog'));
        $this->post(route('toko.join.store'), ['name' => 'Agen Baru', 'phone' => '857 1234 9989', 'level' => 'Agen']);

        $this->assertSame(PartnerStatus::Active, Partner::query()->where('name', 'Toko Baru')->sole()->status);
        $this->assertSame(PartnerStatus::Pending, Partner::query()->where('name', 'Agen Baru')->sole()->status);
    }

    public function test_joining_requires_a_name_and_phone(): void
    {
        $this->post(route('toko.join.store'), ['level' => 'Reseller'])->assertSessionHasErrors(['name', 'phone']);
    }
}
