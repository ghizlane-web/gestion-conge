import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
    FileText, 
    Clock, 
    CheckCircle2, 
    XCircle, 
    Calendar,
    Phone,
    MapPin,
    AlertCircle
} from 'lucide-react';
import TopBanner from './components/TopBanner';
import EmployeeNavbar from './components/EmployeeNavbar';

const EmployeeRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // جلب طلبات الموظف المتصل من الـ API
    useEffect(() => {
        const fetchMyRequests = async () => {
            try {
                const token = localStorage.getItem('auth_token');
                const res = await axios.get('/api/employee-demandes', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                console.log("=== API RESPONSE ===");
                console.log(res.data);

                // l-Idla7 hna: nchoufo wash res.data.demandes jaya bhal l-Back-end
                if (res.data && Array.isArray(res.data.demandes)) {
                    setRequests(res.data.demandes);
                } else if (res.data && Array.isArray(res.data.data)) {
                    setRequests(res.data.data);
                } else if (Array.isArray(res.data)) {
                    setRequests(res.data);
                } else {
                    setRequests([]);
                }

            } catch (err) {
                console.error("Error fetching employee requests:", err);
                setRequests([]); // حماية حتى ف حالة الخطأ
            } finally {
                setLoading(false);
            }
        };

        fetchMyRequests();
    }, []);

    // حساب إحصائيات سريعة للطلبات
    const stats = {
        total: requests.length,
        pending: requests.filter(r => r.statut === 'en_attente').length,
        approved: requests.filter(r => r.statut === 'accepte' || r.statut === 'acceptee' || r.statut === 'approuve').length,
        rejected: requests.filter(r => r.statut === 'refuse' || r.statut === 'refusee').length,
    };

    // دالة لتلوين شارة الحالة (Statut Badge)
    const getStatutBadge = (statut) => {
        switch (statut) {
            case 'en_attente':
                return <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-semibold border border-amber-100 flex items-center gap-1 w-fit">قيد الدراسة <Clock size={12} /></span>;
            case 'accepte':
            case 'acceptee':
            case 'approuve':
                return <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-semibold border border-emerald-100 flex items-center gap-1 w-fit">تم القبول <CheckCircle2 size={12} /></span>;
            case 'refuse':
            case 'refusee':
                return <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-semibold border border-red-100 flex items-center gap-1 w-fit">مرفوض <XCircle size={12} /></span>;
            default:
                return <span className="px-3 py-1 bg-gray-50 text-gray-600 rounded-full text-xs font-semibold border border-gray-100 w-fit">{statut}</span>;
        }
    };

    // دالة لتلوين شارة حالة العودة (Etat Retour)
    const getRetourBadge = (etat) => {
        if (etat === 'retourne' || etat === 'confirmé') {
            return (
             <span className="text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-md whitespace-nowrap inline-block text-center min-w-[90px]">
                تمت العودة
             </span>
            );
        }
        return ( 
          <span className="text-xs text-gray-400 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md whitespace-nowrap inline-block text-center min-w-[90px]">
            لم يؤكد بعد
          </span>
         );
    };

    // فلترة الطلبات بناءً على بحث المستخدم (بحث بسنة الإجازة أو اسم النائب)
    const filteredRequests = requests.filter(req => {
        return (
            req.annee_conge?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            req.nom_remplacant?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    });

    return (
        <div className="min-h-screen bg-gray-50">
            {/* 1. البانر العلوي */}
            <TopBanner search={searchTerm} setSearch={setSearchTerm} />

            {/* 2. الهيكل الرئيسي المقلوب RTL */}
            <div className="flex flex-row-reverse" dir="rtl">
                
                {/* المحتوى الداخلي لصفحة الطلبات */}
                <main className="flex-1 p-10 overflow-x-hidden">
                    
                    {/* عنوان الصفحة */}
                    <div className="mb-8 border-b border-gray-100 pb-5 flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-[#1C2434]">تتبع طلباتي</h1>
                            <p className="text-gray-500 mt-1">عرض حالة طلبات الإجازة الخاصة بك وتاريخ استئناف العمل</p>
                        </div>
                    </div>

                    {/* بطاقات إحصائية مصغرة وسريعة */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl"><FileText size={22} /></div>
                            <div><p className="text-sm text-gray-400">إجمالي الطلبات</p><h3 className="text-xl font-bold text-gray-800">{stats.total}</h3></div>
                        </div>
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                            <div className="p-3 bg-amber-50 text-amber-500 rounded-xl"><Clock size={22} /></div>
                            <div><p className="text-sm text-gray-400">طلبات معلقة</p><h3 className="text-xl font-bold text-gray-800">{stats.pending}</h3></div>
                        </div>
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                            <div className="p-3 bg-emerald-50 text-emerald-500 rounded-xl"><CheckCircle2 size={22} /></div>
                            <div><p className="text-sm text-gray-400">طلبات مقبولة</p><h3 className="text-xl font-bold text-gray-800">{stats.approved}</h3></div>
                        </div>
                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                            <div className="p-3 bg-red-50 text-red-500 rounded-xl"><XCircle size={22} /></div>
                            <div><p className="text-sm text-gray-400">طلبات مرفوضة</p><h3 className="text-xl font-bold text-gray-800">{stats.rejected}</h3></div>
                        </div>
                    </div>

                    {/* جدول عرض الطلبات */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        {loading ? (
                            <div className="p-10 flex flex-col items-center justify-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3C50E0]"></div>
                                <p className="text-gray-400 text-sm mt-3">جاري تحميل طلباتك...</p>
                            </div>
                        ) : filteredRequests.length === 0 ? (
                            <div className="p-12 text-center">
                                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                    <AlertCircle size={28} />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-700">لا توجد طلبات بعد</h3>
                                <p className="text-gray-400 text-sm mt-1">لم تقم بتقديم أي طلب إجازة حتى الآن أو لا يوجد نتائج للبحث.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-right border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/70 border-b border-gray-100 text-gray-400 text-xs font-bold uppercase">
                                            <th className="p-4 pr-6">سنة الإجازة</th>
                                            <th className="p-4">نوع الإجازة</th>
                                            <th className="p-4">تاريخ البدء</th>
                                            <th className="p-4">تاريخ الاستئناف</th>
                                            <th className="p-4">المعطيات الشخصية فالعطلة</th>
                                            <th className="p-4">الموظف النائب (Remplaçant)</th>
                                            <th className="p-4">حالة الطلب</th>
                                            <th className="p-4 pl-6 whitespace-nowrap text-left">حالة العودة</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50 text-sm text-gray-700">
                                        {filteredRequests.map((req) => (
                                            <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                                                {/* سنة الإجازة */}
                                                <td className="p-4 pr-6 font-medium text-[#1C2434]">{req.annee_conge}</td>
                                                
                                                {/* نوع الإجازة */}
                                                <td className="p-4">
                                                    <span className="font-semibold text-gray-600">
                                                        {req.type?.libelle || `نوع ${req.type_conge_id}`}
                                                    </span>
                                                </td>
                                                
                                                {/* تاريخ البدء */}
                                                <td className="p-4">
                                                    <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                                                        <Calendar size={14} className="text-gray-400" />
                                                        {req.date_debut}
                                                    </div>
                                                </td>
                                                
                                                {/* تاريخ الاستئناف */}
                                                <td className="p-4">
                                                    <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                                                        <Calendar size={14} className="text-indigo-400" />
                                                        <span className="text-indigo-600 font-medium">{req.date_reprise}</span>
                                                    </div>
                                                </td>
                                                
                                                {/* المعطيات الشخصية */}
                                                <td className="p-4 max-w-[200px]">
                                                    <div className="space-y-1 text-xs text-gray-500">
                                                        <div className="flex items-center gap-1"><Phone size={12} /> {req.telephone_contact}</div>
                                                        <div className="flex items-center gap-1 truncate" title={req.adresse_pendant_conge}>
                                                            <MapPin size={12} /> {req.adresse_pendant_conge}
                                                        </div>
                                                    </div>
                                                </td>
                                                
                                                {/* الموظف النائب */}
                                                <td className="p-4">
                                                    {req.nom_remplacant ? (
                                                        <div className="text-xs">
                                                            <p className="font-medium text-gray-650">{req.nom_remplacant}</p>
                                                            <p className="text-gray-400 mt-0.5">PPR: {req.ppr_remplacant}</p>
                                                        </div>
                                                    ) : (
                                                        <span className="text-xs text-gray-400">—</span>
                                                    )}
                                                </td>
                                                
                                                {/* حالة الطلب (Statut) */}
                                                <td className="p-4">{getStatutBadge(req.statut)}</td>
                                                
                                                {/* حالة العودة (Etat retour) */}
                                                <td className="p-4 pl-6 min-w-[120px]">{getRetourBadge(req.etat_retour)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </main>

                {/* 3. النبار الجانبية الخاصة بالموظف */}
                <EmployeeNavbar />
                
            </div>
        </div>
    );
};

export default EmployeeRequests;