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
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('name')->index();
            $table->string('category')->index();
            $table->string('image');
            $table->text('description');
            $table->unsignedInteger('price');
            $table->decimal('discount_factor', 5, 3)->default(1);
            $table->unsignedInteger('weight');
            $table->json('colors');
            $table->json('sizes');
            $table->json('size_surcharges');
            $table->string('variant_label');
            $table->unsignedInteger('quota');
            $table->unsignedInteger('sold')->default(0);
            $table->string('status')->index();
            $table->boolean('is_orderable')->default(true);
            $table->boolean('is_new')->default(false);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
