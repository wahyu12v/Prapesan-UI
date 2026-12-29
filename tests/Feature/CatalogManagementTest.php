<?php

namespace Tests\Feature;

use App\Enums\PartnerStatus;
use App\Enums\ProductStatus;
use App\Enums\Role;
use App\Models\Level;
use App\Models\Partner;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class CatalogManagementTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->actingAs(User::factory()->create());
    }

    public function test_product_is_created_with_a_base_price_and_size_surcharge(): void
    {
        $this->postJson(route('app.products.store'), $this->productPayload())->assertCreated();

        $product = Product::query()->sole();
        $this->assertSame(200000, $product->price);
        $this->assertSame(215000, $product->priceFor(null, 'XL'));
        $this->assertSame(ProductStatus::Active, $product->status);
    }

    public function test_product_needs_a_price_for_every_size(): void
    {
        $this->postJson(route('app.products.store'), ['prices' => ['M' => 200000]] + $this->productPayload())->assertUnprocessable()->assertJsonValidationErrors('prices');
    }

    public function test_product_can_be_edited_archived_deleted_and_restored(): void
    {
        $product = Product::factory()->create();

        $this->putJson(route('app.products.update', $product), $this->productPayload())->assertOk();
        $this->assertSame('Gamis Uji', $product->refresh()->name);

        $this->patchJson(route('app.products.archive', $product))->assertOk();
        $this->assertSame(ProductStatus::Archived, $product->refresh()->status);

        $this->deleteJson(route('app.products.destroy', $product))->assertOk();
        $this->assertSoftDeleted($product);

        $this->patchJson(route('app.products.restore', $product))->assertOk();
        $this->assertNotSoftDeleted($product);
    }

    public function test_partner_can_be_approved_and_moved_to_another_level(): void
    {
        $partner = Partner::factory()->pending()->create();
        $level = Level::factory()->create(['name' => 'Agen']);

        $this->patchJson(route('app.partners.status', $partner), ['status' => 'Aktif'])->assertOk();
        $this->patchJson(route('app.partners.level', $partner), ['level' => $level->name])->assertOk();

        $this->assertSame(PartnerStatus::Active, $partner->refresh()->status);
        $this->assertSame($level->id, $partner->level_id);
    }

    public function test_level_discount_changes_partner_prices(): void
    {
        $level = Level::factory()->create();
        $product = Product::factory()->create();

        $this->putJson(route('app.levels.update', $level), ['name' => $level->name, 'discount' => 30000, 'min_qty' => 6])->assertOk();

        $this->assertSame(209000, $product->priceFor($level->refresh()));
    }

    public function test_store_settings_and_logo_are_saved(): void
    {
        Storage::fake('public');
        $store = Store::factory()->create();

        $this->postJson(route('app.settings.update'), ['name' => 'Toko Uji', 'deposit_percent' => 40])->assertOk();
        $this->post(route('app.settings.update'), ['logo' => UploadedFile::fake()->create('logo.php', 20, 'text/x-php')], ['Accept' => 'application/json'])->assertUnprocessable();

        $this->assertSame('Toko Uji', $store->refresh()->name);
        $this->assertSame(40, (int) $store->deposit_percent);
    }

    public function test_owner_role_cannot_be_changed_from_the_team_page(): void
    {
        $owner = User::factory()->create();
        $admin = User::factory()->role(Role::Admin)->create();

        $this->patchJson(route('app.team.update', $owner), ['role' => 'Gudang'])->assertForbidden();
        $this->patchJson(route('app.team.update', $admin), ['role' => 'Gudang'])->assertOk();

        $this->assertSame(Role::Warehouse, $admin->refresh()->role);
    }

    /**
     * @return array<string, mixed>
     */
    private function productPayload(): array
    {
        return [
            'name' => 'Gamis Uji', 'category' => 'Gamis', 'weight' => 400, 'description' => '', 'colors' => ['Sage'], 'sizes' => ['M', 'XL'],
            'prices' => ['M' => 200000, 'XL' => 215000], 'visible' => true, 'is_orderable' => true, 'is_new' => false,
        ];
    }
}
