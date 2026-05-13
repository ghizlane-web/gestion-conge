<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TypeCongeSeeder extends Seeder
{
    public function run(): void {
    $types = [
        ['libelle' => 'رخصة سنوية', 'total_jours_annuel' => 22],
        ['libelle' => 'رخصة الامومة', 'total_jours_annuel' => 60],
        ['libelle' => 'رخصة الابوة', 'total_jours_annuel' => 15],
        ['libelle' => 'رخصة مرضية', 'total_jours_annuel' => 365],
        ['libelle' => 'رخصة التغيب', 'total_jours_annuel' => 10],
    ];

    foreach ($types as $type) {
        \App\Models\TypeConge::create($type);
    }
}
}
