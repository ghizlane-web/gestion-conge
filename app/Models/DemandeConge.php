<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class DemandeConge extends Model
{
    use HasFactory;
    protected $fillable = [
        'employe_id',
        'type_conge_id',
        'annee_conge',
        'date_debut',
        'date_reprise',
        'telephone_contact',
        'adresse_pendant_conge',
        'ppr_remplacant',
        'nom_remplacant',
        'observations',
        'statut',
        'etat_retour',
    ];

    // Tjib l-employé li dar had l-demande
    public function employe() {
        return $this->belongsTo(Employe::class);
    }

    // Tjib l-no3 d l-congé dyal had l-demande
    public function type() {
        return $this->belongsTo(TypeConge::class, 'type_conge_id');
    }
}
