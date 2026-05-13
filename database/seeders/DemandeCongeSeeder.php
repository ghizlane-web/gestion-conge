<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\DemandeConge;
use App\Models\Employe;
use Carbon\Carbon;

class DemandeCongeSeeder extends Seeder
{
    public function run()
    {
        $employe = Employe::first();

        if (!$employe) {
            $this->command->info("خاص يكون عندك موظف واحد على الأقل!");
            return;
        }

        $data = [
            [
                'employe_id' => $employe->id,
                'type_conge_id' => 1,
                'annee_conge' => 2024,
                'date_debut' => '2024-03-10',
                'date_reprise' => '2024-03-20',
                'telephone_contact' => '0600000000', // زدنا هادي
                'adresse_pendant_conge' => 'Adresse Test 1', // زدنا هادي
                'ppr_remplacant' => 'PPR123', // زدنا هادي
                'nom_remplacant' => 'Remplacant 1', // زدنا هادي
                'statut' => 'accepte',
                'created_at' => Carbon::now()->subMonths(2),
            ],
            [
                'employe_id' => $employe->id,
                'type_conge_id' => 1,
                'annee_conge' => 2024,
                'date_debut' => '2024-04-05',
                'date_reprise' => '2024-04-15',
                'telephone_contact' => '0611111111',
                'adresse_pendant_conge' => 'Adresse Test 2',
                'ppr_remplacant' => 'PPR456',
                'nom_remplacant' => 'Remplacant 2',
                'statut' => 'en_attente',
                'created_at' => Carbon::now()->subMonth(),
            ],
            [
                'employe_id' => $employe->id,
                'type_conge_id' => 1,
                'annee_conge' => 2024,
                'date_debut' => '2026-05-01',
                'date_reprise' => '2026-05-10',
                'telephone_contact' => '0622222222',
                'adresse_pendant_conge' => 'Adresse Test 3',
                'ppr_remplacant' => 'PPR789',
                'nom_remplacant' => 'Remplacant 3',
                'statut' => 'en_attente',
                'created_at' => Carbon::now(),
            ]
        ];

        foreach ($data as $item) {
            DemandeConge::create($item);
        }

        $this->command->info("تم بنجاح! دبا الـ Dashboard غادي يتغير.");
    }
}