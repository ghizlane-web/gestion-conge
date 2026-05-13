<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('messages', function (Blueprint $table) {
          $table->id();
          $table->text('contenu');
          $table->dateTime('date_message');
          $table->boolean('lu')->default(false);
    // Relations m3a l-Employe (Emetteur / Recepteur)
          $table->foreignId('expediteur_id')->constrained('employes');
          $table->foreignId('destinataire_id')->constrained('employes');
          $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
