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
        Schema::create('employes', function (Blueprint $table) {
            $table->id(); // id_employe
            $table->string('nom_complet');
            $table->string('cadre_actuel');
            $table->string('num_pension')->unique();
            $table->string('telephone');
            $table->string('password');
            $table->boolean('must_change_password')->default(true);
            $table->string('role')->default('employe'); 
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employes');
    }
};
