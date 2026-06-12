import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import TopBanner from './components/TopBanner'; 
import { Check, X as CloseIcon, User, Calendar, Phone, MapPin } from 'lucide-react';

const PendingRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [searchTerm, setSearchTerm] = useState(''); 

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const token = localStorage.getItem('auth_token');

                const response = await axios.get('/api/demandes-conges', {
                    params: { statut: 'en_attente' },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setRequests(
                    response.data?.demandes ||
                    response.data?.data ||
                    response.data?.requests ||
                    response.data ||
                    []
                );

            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, []);

    // ================= HANDLE STATUS =================
    const handleStatusChange = async (id, newStatus, e) => {
        e.stopPropagation(); 

        const actionText = newStatus === 'acceptee' ? 'قبول' : 'رفض';
        const confirmAction = window.confirm(`هل أنت متأكد من ${actionText} هذا الطلب؟`);
        if (!confirmAction) return;

        try {
            const token = localStorage.getItem('auth_token');

            await axios.put(`/api/demandes-conges/${id}/statut`, {
                statut: newStatus
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setRequests(prev => prev.filter(req => req.id !== id));
            alert(`تم ${actionText} الطلب بنجاح`);

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "وقع مشكل أثناء المعالجة");
        }
    };

    const openDetails = (req) => {
        setSelectedRequest(req);
    };

    // فلترة البيانات بناءً على داكشي اللي كيتكتب فـ الـ TopBanner
    const filteredRequests = requests.filter((req) => {
        const employeeName = req.employe?.nom_complet?.toLowerCase() || '';
        const leaveType = req.type?.libelle?.toLowerCase() || '';
        const search = searchTerm.toLowerCase();

        return employeeName.includes(search) || leaveType.includes(search);
    });

    return (
        <div className="min-h-screen bg-gray-50">
            <TopBanner search={searchTerm} setSearch={setSearchTerm} />

            <div className="flex flex-row-reverse" dir="rtl">
                <main className="flex-1 p-10 overflow-x-hidden">

                    <div className="mb-8 border-b border-gray-100 pb-5">
                        <h1 className="text-2xl font-bold text-[#1C2434]">
                            الطلبات في الانتظار
                        </h1>
                        <p className="text-gray-500 mt-1">مراجعة ومعالجة طلبات الإجازات المقدمة من طرف الموظفين</p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        {loading ? (
                            <div className="p-10 flex flex-col items-center justify-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3C50E0]"></div>
                                <p className="text-gray-400 text-sm mt-3">جاري تحميل الطلبات...</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-right border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/70 border-b border-gray-100 text-gray-400 text-xs font-bold uppercase whitespace-nowrap">
                                            <th className="p-4 pr-6">الموظف</th>
                                            <th className="p-4">نوع الإجازة</th>
                                            <th className="p-4">تاريخ البدء</th>
                                            <th className="p-4">تاريخ الاستئناف</th>
                                            <th className="p-4">المعطيات الشخصية فالعطلة</th>
                                            <th className="p-4">الموظف النائب (REMPLAÇANT)</th>
                                            <th className="p-4 text-center pl-6">الإجراءات</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-50 text-gray-700">
                                        {filteredRequests?.length > 0 ? (
                                            filteredRequests.map((req) => (
                                                <tr
                                                    key={req.id}
                                                    className="hover:bg-gray-50/50 cursor-pointer transition-colors"
                                                    onClick={() => openDetails(req)}
                                                >
                                                    {/* الموظف */}
                                                    <td className="p-4 pr-6 font-medium text-[#1C2434]">
                                                        <div className="flex items-center gap-2">
                                                            <div className="p-2 bg-slate-50 rounded-lg text-slate-400"><User size={14} /></div>
                                                            <span>{req.employe?.nom_complet ?? '---'}</span>
                                                        </div>
                                                    </td>

                                                    {/* نوع الإجازة */}
                                                    <td className="p-4">
                                                        <span className="font-semibold text-gray-600">
                                                            {req.type?.libelle ?? `نوع ${req.type_conge_id}`}
                                                        </span>
                                                    </td>

                                                    {/* تاريخ البدء */}
                                                    <td className="p-4 whitespace-nowrap">
                                                        <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                                                            <Calendar size={14} className="text-gray-400" />
                                                            {req.date_debut}
                                                        </div>
                                                    </td>

                                                    {/* تاريخ الاستئناف */}
                                                    <td className="p-4 whitespace-nowrap">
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

                                                    {/* الإجراءات */}
                                                    <td className="p-4 pl-6" onClick={(e) => e.stopPropagation()}>
                                                        <div className="flex gap-2 justify-center items-center whitespace-nowrap">
                                                            <button
                                                                onClick={(e) => handleStatusChange(req.id, 'acceptee', e)}
                                                                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-600 p-2 px-3 rounded-xl text-xs flex items-center gap-1 transition duration-200 border border-emerald-100 font-semibold"
                                                            >
                                                                <Check size={14} />
                                                                قبول
                                                            </button>

                                                            <button
                                                                onClick={(e) => handleStatusChange(req.id, 'refusee', e)}
                                                                className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-2 px-3 rounded-xl text-xs flex items-center gap-1 transition duration-200 border border-rose-100 font-semibold"
                                                            >
                                                                <CloseIcon size={14} />
                                                                رفض
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7" className="p-12 text-center text-gray-400">
                                                    {searchTerm ? "لا توجد نتائج تطابق بحثك" : "لا توجد طلبات في الانتظار حالياً."}
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </main>

                <Navbar />
            </div>

            {/* ================= MODAL DETAILS ================= */}
            {selectedRequest && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white w-full max-w-[550px] rounded-2xl p-5 shadow-2xl relative" dir="rtl">
                        
                        <button
                            onClick={() => setSelectedRequest(null)}
                            className="absolute top-4 left-4 bg-gray-50 hover:bg-rose-50 text-gray-400 hover:text-rose-600 p-1.5 rounded-full transition duration-200"
                        >
                            <CloseIcon size={16} />
                        </button>

                        <h2 className="text-base font-bold mb-4 pb-2 border-b border-gray-100 text-gray-800 flex items-center gap-2">
                            <span>📄</span> تفاصيل طلب الإجازة
                        </h2>

                        <div className="grid grid-cols-2 gap-2.5 text-[11px] text-gray-700">
                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 col-span-2 sm:col-span-1">
                                <span className="text-gray-400 block mb-0.5">👤 الموظف:</span>
                                <span className="font-semibold text-gray-900 text-xs">{selectedRequest.employe?.nom_complet || '---'}</span>
                            </div>

                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 col-span-2 sm:col-span-1">
                                <span className="text-gray-400 block mb-0.5">📋 نوع الإجازة:</span>
                                <span className="font-semibold text-indigo-600 text-xs">{selectedRequest.type?.libelle || '---'}</span>
                            </div>

                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                                <span className="text-gray-400 block mb-0.5">📅 من:</span>
                                <span className="font-medium text-gray-800">{selectedRequest.date_debut || '---'}</span>
                            </div>

                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                                <span className="text-gray-400 block mb-0.5">📅 إلى:</span>
                                <span className="font-medium text-gray-800">{selectedRequest.date_reprise || '---'}</span>
                            </div>

                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                                <span className="text-gray-400 block mb-0.5">🗓️ السنة:</span>
                                <span className="font-medium text-gray-800">{selectedRequest.annee_conge || '---'}</span>
                            </div>

                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                                <span className="text-gray-400 block mb-0.5">📞 الهاتف:</span>
                                <span className="font-medium text-gray-800" dir="ltr">{selectedRequest.telephone_contact || '---'}</span>
                            </div>

                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 col-span-2">
                                <span className="text-gray-400 block mb-0.5">📍 العنوان:</span>
                                <span className="font-medium text-gray-800">{selectedRequest.adresse_pendant_conge || '---'}</span>
                            </div>

                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 col-span-2">
                                <span className="text-gray-400 block mb-0.5">🔄 المعوض:</span>
                                <span className="font-medium text-gray-800">{selectedRequest.nom_remplacant || '---'}</span>
                            </div>

                            <div className="bg-slate-50 p-2 rounded-xl border border-slate-100 col-span-2">
                                <span className="text-gray-400 block mb-0.5">✍️ ملاحظات:</span>
                                <span className="font-medium text-gray-600 italic">{selectedRequest.observations || 'لا توجد ملاحظات'}</span>
                            </div>
                        </div>

                        <div className="mt-4 pt-2 border-t border-gray-100 flex justify-end">
                            <button
                                onClick={() => setSelectedRequest(null)}
                                className="bg-gray-800 hover:bg-gray-700 text-white text-[11px] font-medium px-4 py-1.5 rounded-xl transition duration-150"
                            >
                                إغلاق
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default PendingRequests;