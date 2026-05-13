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
        Schema::create('solde_conges', function (Blueprint $table) {
            $table->id();
            $table->integer('jours_total');
            $table->integer('jours_utilises');
            $table->integer('jours_restants');
            // Foreign Keys
            $table->foreignId('employe_id')->constrained('employes');
            $table->foreignId('type_conge_id')->constrained('type_conges');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('solde_conges');
    }
};
