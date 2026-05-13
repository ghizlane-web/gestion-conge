<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class SoldeConge extends Model
{
    use HasFactory;

    protected $fillable = [
        'jours_total',     
        'jours_utilises',
        'jours_restants',
        'employe_id', 
        'type_conge_id',
    ];
    public function employe() {
        return $this->belongsTo(Employe::class);
    }

    public function type() {
        return $this->belongsTo(TypeConge::class, 'type_conge_id');
    }
}
