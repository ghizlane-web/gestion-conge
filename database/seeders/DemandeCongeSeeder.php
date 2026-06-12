<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\DemandeConge;
use Carbon\Carbon;

class DemandeCongeSeeder extends Seeder
{
    public function run()
    {
        DemandeConge::truncate();
        $data = [
            [
                'employe_id' => 110, // حط ID ديال الموظف
                'type_conge_id' => 1, // حط ID ديال type conge
                'annee_conge' => 2024,
                'date_debut' => '2024-03-10',
                'date_reprise' => '2024-03-20',
                'telephone_contact' => '0600000000',
                'adresse_pendant_conge' => 'Adresse Test 1',
                'ppr_remplacant' => 'PPR123',
                'nom_remplacant' => 'Remplacant 1',
                'statut' => 'accepte',
                'created_at' => Carbon::now()->subMonths(2),
            ],

            [
                'employe_id' => 3,
                'type_conge_id' => 3,
                'annee_conge' => 2026,
                'date_debut' => '2026-06-01',
                'date_reprise' => '2026-06-15',
                'telephone_contact' => '0611111111',
                'adresse_pendant_conge' => 'Adresse Test 2',
                'ppr_remplacant' => 'PPR456',
                'nom_remplacant' => 'Remplacant 2',
                'statut' => 'en_attente',
                'created_at' => Carbon::now()->subMonth(),
            ],

            [
                'employe_id' => 2,
                'type_conge_id' => 5,
                'annee_conge' => 2026,
                'date_debut' => '2026-05-01',
                'date_reprise' => '2026-05-10',
                'telephone_contact' => '0622222222',
                'adresse_pendant_conge' => 'Adresse Test 3',
                'ppr_remplacant' => 'PPR789',
                'nom_remplacant' => 'Remplacant 3',
                'statut' => 'refuse',
                'created_at' => Carbon::now(),
            ],
            [
                'employe_id' => 8,
                'type_conge_id' => 5,
                'annee_conge' => 2026,
                'date_debut' => '2026-05-10',
                'date_reprise' => '2026-05-18',
                'telephone_contact' => '0630627843',
                'adresse_pendant_conge' => 'Adresse Test 3',
                'ppr_remplacant' => 'PPR789',
                'nom_remplacant' => 'Remplacant 3',
                'statut' => 'accepte',
                'created_at' => Carbon::now(),
            ],
            [
                'employe_id' => 6,
                'type_conge_id' => 5,
                'annee_conge' => 2026,
                'date_debut' => '2026-05-10',
                'date_reprise' => '2026-05-18',
                'telephone_contact' => '0622222222',
                'adresse_pendant_conge' => 'Adresse Test 3',
                'ppr_remplacant' => 'PPR789',
                'nom_remplacant' => 'Remplacant 3',
                'statut' => 'accepte',
                'created_at' => Carbon::now(),
            ],
            [
                'employe_id' => 6,
                'type_conge_id' => 1,
                'annee_conge' => 2026,
                'date_debut' => '2026-05-06',
                'date_reprise' => '2026-05-26',
                'telephone_contact' => '0622222222',
                'adresse_pendant_conge' => 'Adresse Test 3',
                'ppr_remplacant' => 'PPR789',
                'nom_remplacant' => 'Remplacant 3',
                'statut' => 'accepte',
                'created_at' => Carbon::now(),
            ],
            [
                'employe_id' => 10,
                'type_conge_id' => 5,
                'annee_conge' => 2026,
                'date_debut' => '2026-05-17',
                'date_reprise' => '2026-05-20',
                'telephone_contact' => '0622222222',
                'adresse_pendant_conge' => 'Adresse Test 3',
                'ppr_remplacant' => 'PPR789',
                'nom_remplacant' => 'Remplacant 3',
                'statut' => 'accepte',
                'created_at' => Carbon::now(),
            ],
            [
                'employe_id' => 110,
                'type_conge_id' => 5,
                'annee_conge' => 2026,
                'date_debut' => '2026-05-17',
                'date_reprise' => '2026-05-20',
                'telephone_contact' => '0622222222',
                'adresse_pendant_conge' => 'Adresse Test 3',
                'ppr_remplacant' => 'PPR789',
                'nom_remplacant' => 'Remplacant 3',
                'statut' => 'accepte',
                'created_at' => Carbon::now(),
            ],
             [
                'employe_id' => 110,
                'type_conge_id' => 5,
                'annee_conge' => 2026,
                'date_debut' => '2026-06-10',
                'date_reprise' => '2026-06-20',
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

        $this->command->info("success");
    }
}