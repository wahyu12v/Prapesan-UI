<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('stores', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('whatsapp');
            $table->string('city');
            $table->text('description')->nullable();
            $table->string('logo_path')->nullable();
            $table->unsignedTinyInteger('deposit_percent')->default(50);
            $table->unsignedSmallInteger('deposit_hours')->default(24);
            $table->unsignedTinyInteger('settlement_days')->default(3);
            $table->json('payment_channels');
            $table->string('plan_period')->nullable();
            $table->string('plan_method')->nullable();
            $table->string('billing_method')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('stores');
    }
};
