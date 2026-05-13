<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Message extends Model
{
    use HasFactory;
    protected $fillable = [
        'contenu',
        'date_message',
        'lu',
        'expediteur_id',
        'destinataire_id',
    ];
    // L-expéditeur d l-message
    public function expediteur() {
        return $this->belongsTo(Employe::class, 'expediteur_id');
    }

    // L-destinataire d l-message
    public function destinataire() {
        return $this->belongsTo(Employe::class, 'destinataire_id');
    }
}
