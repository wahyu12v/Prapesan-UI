<?php

namespace App\Providers;

use App\View\Composers\AppLayoutComposer;
use App\View\Composers\StoreLayoutComposer;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\View;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Model::preventLazyLoading(! $this->app->isProduction());

        Blade::if('owner', fn (): bool => (bool) auth()->user()?->role->canSeeRevenue());

        View::composer('components.layouts.app', AppLayoutComposer::class);
        View::composer('components.layouts.store', StoreLayoutComposer::class);
    }
}
