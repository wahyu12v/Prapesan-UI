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
        Schema::create('po_sessions', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('prefix', 4)->unique();
            $table->string('name');
            $table->string('short_name');
            $table->string('status')->index();
            $table->timestamp('opens_at');
            $table->timestamp('closes_at');
            $table->date('ready_at');
            $table->unsignedTinyInteger('deposit_percent')->default(50);
            $table->unsignedSmallInteger('deposit_hours')->default(24);
            $table->unsignedTinyInteger('settlement_days')->default(3);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('po_sessions');
    }
};
