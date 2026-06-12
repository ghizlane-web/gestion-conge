<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\DemandeConge;

class DemandeCongeController extends Controller
{
    /**
     * جلب طلبات العطل مع إمكانية الفلترة
     */
    public function index(Request $request)
    {
        try {
            $query = DemandeConge::with(['employe', 'type']);

            // فلترة حسب الحالة (en_attente مثلاً) إيلا جات من الـ Frontend
            if ($request->filled('statut')) {
                $query->where('statut', $request->statut);
            }

            // جلب البيانات مرتبة من الأحدث إلى الأقدم
            $demandes = $query->latest()->get();

            return response()->json($demandes, 200);

        } catch (\Exception $e) {
            // فاش كيكون Error 500 هاد السطر غايقول ليك علاش فـ الـ Preview ديال المتصفح
            return response()->json([
                'error' => 'خطأ في السيرفر',
                'message' => $e->getMessage()
            ], 500);
        }
    }
    public function update(Request $request, $id)
{
    dd($request->all());
}

   public function destroy($id)
   {
    $employee = Employee::findOrFail($id);
    $employee->delete();

    return response()->json([
        'message' => 'Deleted successfully'
    ]);
   }
   public function updateStatut(Request $request, $id)
{
    $request->validate([
        'statut' => 'required|in:acceptee,refusee' // التحقق بلي جاية يا مقبول يا مرفوض
    ]);

    try {
        $demande = \App\Models\DemandeConge::findOrFail($id);
        
        // تحديث الحالة وحفظها
        $demande->statut = $request->statut;
        $demande->save();

        return response()->json([
            'message' => 'تم تحديث حالة الطلب بنجاح',
            'demande' => $demande
        ], 200);

    } catch (\Exception $e) {
        return response()->json([
            'message' => 'وقع خطأ في السيرفر',
            'error' => $e->getMessage()
        ], 500);
    }
}
public function confirmerRetour(Request $request, $id)
{
    // 1. البحث عن طلب الإجازة
    $demande = DemandeConge::find($id);

    if (!$demande) {
        return response()->json([
            'message' => 'الطلب غير موجود'
        ], 404);
    }

    // 2. تحديث الحقل etat_retour لي كاين ف الجدول لـ 'retourne'
    $demande->update([
        'etat_retour' => 'retourne' 
    ]);

    return response()->json([
        'success' => true,
        'message' => 'تم تأكيد عودة الموظف بنجاح وتحديث الحالة.',
        'data' => $demande
    ], 200);
}
}