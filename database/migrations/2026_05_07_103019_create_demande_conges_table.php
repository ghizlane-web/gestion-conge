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
        Schema::create('demande_conges', function (Blueprint $table) {
        $table->id();
        $table->foreignId('employe_id')->constrained('employes');
        $table->foreignId('type_conge_id')->constrained('type_conges');
    // Informations congé
        $table->string('annee_conge');
        $table->date('date_debut');
        $table->date('date_reprise'); 
        $table->string('telephone_contact');
        $table->text('adresse_pendant_conge');
    // Remplacement
        $table->string('ppr_remplacant')->nullable();
        $table->string('nom_remplacant')->nullable();
        $table->text('observations')->nullable();
    // Statut de la demande
        $table->string('statut')->default('en_attente');
    // Etat retour 
        $table->string('etat_retour')->default('en_attente');
        $table->timestamps();
     });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('demande_conges');
    }
};
