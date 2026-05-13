<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Employe;
use App\Models\DemandeConge;
use Illuminate\Support\Facades\DB; // ضروري تزيدي هادي باش نخدمو بـ DB::raw

class DashboardController extends Controller
{
    public function stats()
{
    $employeesCount = \App\Models\Employe::count();
    $pendingRequests = \App\Models\DemandeConge::where('statut', 'en_attente')->count();
    $onLeave = \App\Models\DemandeConge::where('statut', 'accepte')
                ->whereDate('date_debut', '<=', now())
                ->whereDate('date_reprise', '>=', now())
                ->count();

    // جلب بيانات المبيان مع التأكد من أن التواريخ صحيحة
    $chartData = \DB::table('demande_conges')
        ->select(
            \DB::raw("DATE_FORMAT(created_at, '%b') as month"), 
            \DB::raw("COUNT(*) as total")
        )
        ->groupBy('month', 'created_at')
        ->orderBy('created_at', 'ASC')
        ->get()
        ->map(function($item) {
            return [
                'month' => $item->month,
                'total' => (int) $item->total
            ];
        });

    return response()->json([
        'employeesCount' => $employeesCount,
        'pendingRequests' => $pendingRequests,
        'onLeave' => $onLeave,
        'chartData' => $chartData
    ]);
}
}