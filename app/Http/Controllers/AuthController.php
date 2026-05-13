<?php

namespace App\Http\Controllers;

use App\Models\Employe;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        // 1. Validation d l-input
        $fields = $request->validate([
            'num_pension' => 'required|string',
            'password' => 'required|string'
        ]);

        // 2. n-qellbo 3la l-mouwaddaf b num_pension
        $employe = Employe::where('num_pension', $fields['num_pension'])->first();

        // 3. n-checkiw password
        if (!$employe || !Hash::check($fields['password'], $employe->password)) {
            return response([
                'message' => 'رقم التأجير أو كلمة السر خاطئة'
            ], 401);
        }

        // 4. n-creeyo Token (Sanctum)
        $token = $employe->createToken('myapptoken')->plainTextToken;

        // 5. n-rej3ou l-data m3a l-Role
        return response([
            'employe' => $employe,
            'token' => $token,
            'role' => $employe->role,
            'must_change_password' => $employe->must_change_password
        ], 200);
    }

    public function logout(Request $request)
    {
        auth()->user()->tokens()->delete();
        return response(['message' => 'Logged out successfully']);
    }
}