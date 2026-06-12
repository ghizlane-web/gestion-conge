<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Employe;
use App\Models\DemandeConge;

class EmployeeController extends Controller
{
    public function index()
    {
        return Employe::all();
    }

    public function update(Request $request, $id)
    {
        $employee = Employe::findOrFail($id);

        $employee->update([
            'cadre_actuel' => $request->cadre_actuel
        ]);

        return response()->json($employee);
    }

    public function destroy($id)
    {
        $employee = Employe::findOrFail($id);
        DemandeConge::where('employe_id', $id)->delete();
        $employee->delete();
        return response()->json([
        'message' => 'تم حذف الموظف بنجاح'
        ]);
    }
    public function store(Request $request) 
    {
      try {
         $validated = $request->validate([
        'nom_complet' => 'required|string|max:255',
        'cadre_actuel' => 'required|string|max:255',
        'num_pension' => 'required|string|unique:employes,num_pension',
        'telephone' => 'required|string',
        ]);

        // تشفير الباسورد
        $validated['password'] = bcrypt($request->num_pension);
        $validated['role'] = 'employe';
        $employee = \App\Models\Employe::create($validated);
        return response()->json([
        'message' => 'تمت الإضافة بنجاح',
        'employee' => $employee
         ], 201);
      }catch (\Illuminate\Validation\ValidationException $e) {
        return response()->json([
            'message' => 'البيانات المدخلة غير صالحة',
            'errors' => $e->errors()
        ], 422);
    } catch (\Exception $e) {
        return response()->json([
            'error' => 'خطأ في السيرفر',
            'message' => $e->getMessage()
        ], 500);
    }
    }
    public function details($id)
    {
        $employee = Employe::with([
        'demandes.typeConge',
        'soldes.typeConge'
        ])->findOrFail($id);
        return response()->json([
        'employee' => $employee,
        'demandes' => $employee->demandes,
        'soldes' => $employee->soldes
        ]);
    }
}
