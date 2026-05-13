<?php

namespace App\Models;


use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Employe extends Authenticatable 
{
    use HasApiTokens, HasFactory, Notifiable; 

    protected $fillable = [
        'nom_complet',
        'cadre_actuel',
        'num_pension',
        'telephone',
        'password',
        'role',
        'must_change_password',
    ];

    // Bach Laravel i-3raf blli l-password smitou 'password' f l-base
    protected $hidden = [
        'password',
        'remember_token',
    ];

    public function demandes() {
        return $this->hasMany(DemandeConge::class);
    }
    public function soldes() {
        return $this->hasMany(SoldeConge::class);
    }
}