<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\DemandeConge; // Mat nsaash t-importer l-Model dyal l-migration dyalk

class EmployeDemandeController extends Controller
{
    public function index(Request $request)
    {
        try {
            // 1. T’كد blli l-user authenticated
            $user = $request->user();
            
            if (!$user) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Utilisateur non authentifié ou Token invalide.'
                ], 401); // 401 Unauthorized hsen mn 500
            }

            // 2. Récupérer l-demandes li 3ndhom employe_id matched m3a l-ID dyal l-User
            // (Hna kankan-supposé blli l-User model 3ndo id kay-corespond l-employe_id)
            $demandes = DemandeConge::where('employe_id', $user->id)
                                    ->with('type') // Ila knti dayr relation f l-Model
                                    ->get();

            return response()->json([
                'status' => 'success',
                'user' => $user,
                'demandes' => $demandes
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Une erreur est survenue lors de la récupération des demandes.',
                'error' => $e->getMessage() // Ghadi tban lik f console exact chno waqe3
            ], 500);
        }
    }
}