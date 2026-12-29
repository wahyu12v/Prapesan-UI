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
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('number')->unique();
            $table->foreignId('partner_id')->index()->constrained()->cascadeOnDelete();
            $table->foreignId('po_session_id')->index()->constrained()->cascadeOnDelete();
            $table->string('status')->index();
            $table->string('stage');
            $table->unsignedInteger('qty');
            $table->unsignedInteger('subtotal');
            $table->unsignedInteger('discount')->default(0);
            $table->unsignedInteger('shipping_cost')->default(0);
            $table->unsignedInteger('total');
            $table->string('courier');
            $table->string('tracking_number')->nullable();
            $table->text('note')->nullable();
            $table->string('rejection_reason')->nullable();
            $table->timestamp('ordered_at')->index();
            $table->timestamp('proof_uploaded_at')->nullable();
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
