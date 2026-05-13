<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class TypeConge extends Model
{
    use HasFactory;
    protected $fillable = [
        'libelle',
        'total_jours_annuel',
    ];
    public function demandes() {
        return $this->hasMany(DemandeConge::class);
    }

    public function soldes() {
        return $this->hasMany(SoldeConge::class);
    }
}
