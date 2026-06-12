<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DemandeCongeController;
use App\Http\Controllers\EmployeeController;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request; // ✅ مهم
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\EmployeProfileController;
use App\Http\Controllers\EmployeDemandeController;
// Login (Public)
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/dashboard-stats', [DashboardController::class, 'stats']);

    Route::get('/demandes-conges', [DemandeCongeController::class, 'index']);

    Route::put('/demandes-conges/{id}/statut', [DemandeCongeController::class, 'updateStatut']);

    Route::put('/demandes-conges/{id}/confirmer-retour', [DemandeCongeController::class, 'confirmerRetour']);

    // Employees
    Route::get('/employees', [EmployeeController::class, 'index']);
    Route::post('/employees', [EmployeeController::class, 'store']);
    Route::put('/employees/{id}', [EmployeeController::class, 'update']);
    Route::delete('/employees/{id}', [EmployeeController::class, 'destroy']);
    Route::get('/employees/{id}/details', [EmployeeController::class, 'details']);

    // User profile
    Route::get('/user-profile', function (Request $request) {
        return response()->json($request->user());
    });
    Route::put('/profile/telephone', [ProfileController::class, 'updateTelephone']);
    Route::get('/employee-profile', [EmployeProfileController::class, 'show']);
    Route::get('/employee-demandes', [EmployeDemandeController::class, 'index']);
    

});