<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;


// Route dyal Login (Public)
Route::post('/login', [AuthController::class, 'login']);

// Routes li khasshom Token (Protected)
Route::group(['middleware' => ['auth:sanctum']], function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/dashboard-stats', [DashboardController::class, 'stats']);
});
Route::middleware('auth:sanctum')->get('/employees', function () {
    // T-akkdi blli kat-red ghir l-get() nichan
    return response()->json(App\Models\Employe::where('role', 'employe')->get());
});