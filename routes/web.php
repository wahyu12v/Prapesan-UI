<?php

use App\Http\Controllers\App\DashboardController;
use App\Http\Controllers\App\InvoiceController;
use App\Http\Controllers\App\LevelController;
use App\Http\Controllers\App\OrderController;
use App\Http\Controllers\App\PartnerController;
use App\Http\Controllers\App\PoSessionController;
use App\Http\Controllers\App\ProductController;
use App\Http\Controllers\App\ReportController;
use App\Http\Controllers\App\SettingsController;
use App\Http\Controllers\App\SubscriptionController;
use App\Http\Controllers\App\TeamController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Toko\AccountController;
use App\Http\Controllers\Toko\CartController;
use App\Http\Controllers\Toko\CatalogController;
use App\Http\Controllers\Toko\CheckoutController;
use App\Http\Controllers\Toko\JoinController;
use App\Http\Controllers\Toko\PurchaseController;
use Illuminate\Support\Facades\Route;

/* ---------- Website publik ---------- */
Route::view('/', 'site.index')->name('home');

foreach (['fitur', 'harga', 'demo', 'bantuan', 'privasi', 'syarat', 'sitemap', 'styleguide'] as $page) {
    Route::view($page, "site.{$page}")->name($page);
}

/* ---------- Akun ---------- */
Route::controller(AuthController::class)->group(function (): void {
    Route::get('masuk', 'create')->name('login');
    Route::post('masuk', 'store')->middleware('throttle:10,1')->name('login.store');
    Route::post('masuk/demo/{role}', 'demo')->whereIn('role', ['owner', 'admin'])->name('login.demo');
    Route::post('keluar', 'destroy')->name('logout');
});

Route::view('daftar', 'auth.daftar')->name('register');
Route::view('lupa-sandi', 'auth.lupa-sandi')->name('password.request');
Route::view('verifikasi', 'auth.verifikasi')->name('verification');

foreach (['profil', 'produk', 'harga', 'mitra', 'selesai'] as $step) {
    Route::view("onboarding-{$step}", "onboarding.{$step}")->name("onboarding.{$step}");
}

/* ---------- Dashboard toko ---------- */
Route::prefix('app')->name('app.')->middleware(['auth', 'role:Owner,Admin,Gudang'])->group(function (): void {
    Route::get('rekap', [ReportController::class, 'production'])->name('rekap');

    Route::middleware('role:Owner,Admin')->group(function (): void {
        Route::get('/', DashboardController::class)->name('dashboard');
        Route::get('cari', [DashboardController::class, 'search'])->name('search');

        Route::controller(OrderController::class)->prefix('pesanan')->name('orders.')->group(function (): void {
            Route::get('/', 'index')->name('index');
            Route::post('/', 'store')->name('store');
            Route::get('ekspor', 'export')->name('export');
            Route::get('{order}', 'show')->name('show');
            Route::post('{order}/konfirmasi', 'confirm')->name('confirm');
            Route::post('{order}/tolak', 'reject')->name('reject');
        });

        Route::controller(InvoiceController::class)->prefix('tagihan')->name('invoices.')->group(function (): void {
            Route::get('/', 'index')->name('index');
            Route::post('{invoice}/bayar', 'pay')->name('pay');
        });

        Route::controller(PartnerController::class)->prefix('mitra')->name('partners.')->group(function (): void {
            Route::get('/', 'index')->name('index');
            Route::get('ekspor', 'export')->name('export');
            Route::get('{partner}', 'show')->name('show');
            Route::patch('{partner}/status', 'updateStatus')->name('status');
            Route::patch('{partner}/level', 'updateLevel')->name('level');
        });

        Route::view('produk-kosong', 'app.produk-kosong')->name('products.empty');
        Route::controller(ProductController::class)->prefix('produk')->name('products.')->group(function (): void {
            Route::get('/', 'index')->name('index');
            Route::post('/', 'store')->name('store');
            Route::get('baru', 'create')->name('create');
            Route::get('{product}/edit', 'edit')->name('edit');
            Route::put('{product}', 'update')->name('update');
            Route::patch('{product}/arsip', 'archive')->name('archive');
            Route::delete('{product}', 'destroy')->name('destroy');
            Route::patch('{product}/pulihkan', 'restore')->withTrashed()->name('restore');
        });

        Route::resource('level-harga', LevelController::class)->only(['index', 'store', 'update'])
            ->parameters(['level-harga' => 'level'])->names('levels');

        Route::controller(PoSessionController::class)->prefix('sesi-po')->name('sessions.')->group(function (): void {
            Route::get('/', 'index')->name('index');
            Route::post('/', 'store')->name('store');
            Route::get('baru', 'create')->name('create');
            Route::get('{poSession}', 'show')->name('show');
            Route::get('{poSession}/edit', 'edit')->name('edit');
            Route::put('{poSession}', 'update')->name('update');
            Route::post('{poSession}/tutup', 'close')->name('close');
            Route::post('{poSession}/produk', 'addProduct')->name('products.store');
            Route::patch('{poSession}/produk/{product}', 'updateProduct')->name('products.update')->scopeBindings();
            Route::delete('{poSession}/produk/{product}', 'removeProduct')->name('products.destroy')->scopeBindings();
        });

        Route::get('pengaturan', [SettingsController::class, 'edit'])->name('settings');
        Route::post('pengaturan', [SettingsController::class, 'update'])->name('settings.update');
        Route::get('pengaturan-tim', [TeamController::class, 'index'])->name('team');
        Route::view('memuat', 'app.memuat')->name('loading');
    });

    Route::middleware('role:Owner')->group(function (): void {
        Route::get('laporan', [ReportController::class, 'sales'])->name('reports');
        Route::get('langganan', [SubscriptionController::class, 'show'])->name('subscription');
        Route::post('langganan', [SubscriptionController::class, 'activate'])->name('subscription.activate');
        Route::post('langganan/metode', [SubscriptionController::class, 'billingMethod'])->name('subscription.method');
        Route::post('pengaturan-tim', [TeamController::class, 'store'])->name('team.store');
        Route::patch('pengaturan-tim/{user}', [TeamController::class, 'update'])->name('team.update');
        Route::post('pengaturan/reset', [SettingsController::class, 'reset'])->name('settings.reset');
    });
});

/* ---------- Portal reseller ---------- */
Route::prefix('toko')->name('toko.')->group(function (): void {
    Route::get('gabung', [JoinController::class, 'create'])->name('join');
    Route::post('gabung', [JoinController::class, 'store'])->middleware('throttle:10,1')->name('join.store');

    Route::middleware('partner')->group(function (): void {
        Route::get('/', [CatalogController::class, 'index'])->name('catalog');
        Route::get('produk/{product}', [CatalogController::class, 'show'])->name('product');

        Route::controller(CartController::class)->prefix('keranjang')->name('cart')->group(function (): void {
            Route::get('/', 'index');
            Route::post('/', 'store')->name('.store');
            Route::patch('{cartItem}', 'update')->name('.update');
            Route::delete('{cartItem}', 'destroy')->name('.destroy');
        });

        Route::get('checkout', [CheckoutController::class, 'create'])->name('checkout');
        Route::post('checkout', [CheckoutController::class, 'store'])->name('checkout.store');
        Route::get('bayar/{invoice}', [CheckoutController::class, 'payment'])->name('payment');
        Route::post('bayar/{invoice}', [CheckoutController::class, 'pay'])->name('payment.store');
        Route::get('sukses/{invoice}', [CheckoutController::class, 'success'])->name('success');

        Route::get('pesanan', [PurchaseController::class, 'orders'])->name('orders');
        Route::get('tagihan', [PurchaseController::class, 'invoices'])->name('invoices');
        Route::get('notifikasi', [PurchaseController::class, 'notifications'])->name('notifications');

        Route::get('akun', [AccountController::class, 'show'])->name('account');
        Route::patch('akun', [AccountController::class, 'update'])->name('account.update');
    });
});
