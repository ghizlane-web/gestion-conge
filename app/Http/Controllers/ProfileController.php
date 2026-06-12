<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function updateTelephone(Request $request)
    {
        $request->validate([
            'telephone' => 'required|string|max:20',
        ]);

        $user = $request->user();

        $user->telephone = $request->telephone;
        $user->save();

        return response()->json([
            'message' => 'Téléphone mis à jour avec succès',
            'telephone' => $user->telephone,
        ]);
    }
}