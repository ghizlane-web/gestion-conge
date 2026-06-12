<?php


namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EmployeProfileController extends Controller
{
    public function show(Request $request)
    {
        return response()->json($request->user());
    }

    public function update(Request $request)
    {
        $user = $request->user();

        $request->validate([
            'nom_complet' => 'sometimes|string',
            'telephone' => 'sometimes|string',
            'cadre_actuel' => 'sometimes|string',
        ]);

        $user->update($request->only([
            'nom_complet',
            'telephone',
            'cadre_actuel'
        ]));

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user
        ]);
    }
}