import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import TopBanner from './components/TopBanner';
import { User, CheckCircle, Calendar, Users, MessageSquare, Phone, MapPin } from 'lucide-react';  

const OnLeaveEmployees = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [allRequests, setAllRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('current'); 

    const fetchCurrentLeaves = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('auth_token');
            const response = await axios.get('/api/demandes-conges', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = response.data?.demandes || response.data?.data || response.data?.requests || response.data || [];
            setAllRequests(data);
        } catch (error) {
            console.error("Error fetching active leaves:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCurrentLeaves();
    }, []);

    const handleConfirmReturn = async (requestId) => {
        const confirmAction = window.confirm('هل أنت متأكد من تأكيد عودة هذا الموظف واستئنافه للعمل؟');
        if (!confirmAction) return;

        try {
            const token = localStorage.getItem('auth_token');
            await axios.put(`/api/demandes-conges/${requestId}/confirmer-retour`, {
                etat_retour: 'retourne'
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            alert('تم تأكيد عودة الموظف بنجاح!');
            fetchCurrentLeaves(); 
        } catch (error) {
            console.error("Error confirming return:", error);
            alert('حدث خطأ أثناء تأكيد العودة.');
        }
    };

    const handleSendWhatsApp = (phone, employeeName, dateReprise) => {
        if (!phone || phone === '---') {
            alert('هذا الموظف ليس لديه رقم هاتف مسجل!');
            return;
        }

        const cleanPhone = phone.replace(/\s+/g, '');
        const message = `السلام عليكم سي ${employeeName}، بخصوص عطلتكم الإدارية، نذكركم أن تاريخ استئناف العمل الخاص بكم هو اليوم ${dateReprise}. المرجو الاتصال بالإدارة لتأكيد حضوركم. وشكراً.`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
    };

    const todayStr = new Date().toISOString().split('T')[0]; 

    const filteredLeaves = allRequests.filter(req => {
        const isAccepted = req.statut === 'accepte' || req.statut === 'acceptee';
        if (!isAccepted) return false;
        if (!req.date_debut || !req.date_reprise) return false;

        if (activeTab === 'current') {
            return todayStr >= req.date_debut && todayStr < req.date_reprise;
        } else {
            return todayStr === req.date_reprise && req.etat_retour !== 'retourne' && req.etat_retour !== 'confirmé';
        }
    });

    const finalDisplayData = filteredLeaves.filter(req => {
        const name = req.employe?.nom_complet?.toLowerCase() || '';
        const type = req.type?.libelle?.toLowerCase() || '';
        const search = searchTerm.toLowerCase();
        return name.includes(search) || type.includes(search);
    });
    
    return (
        <div className="min-h-screen bg-gray-50">
            <TopBanner search={searchTerm} setSearch={setSearchTerm} />

            <div className="flex flex-row-reverse" dir="rtl">
                <main className="flex-1 p-10 overflow-x-hidden">
                    
                    <div className="mb-8 border-b border-gray-100 pb-5">
                        <h1 className="text-2xl font-bold text-[#1C2434]">
                            إدارة الإجازات الحالية والعودة
                        </h1>
                        <p className="text-gray-500 mt-1 text-sm">
                            متابعة الموظفين في عطلة وتأكيد استئناف العمل لتاريخ اليوم (<span className="font-semibold text-indigo-600">{todayStr}</span>)
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-2 mb-6 border-b border-gray-200 text-sm font-medium">
                        <button
                            onClick={() => setActiveTab('current')}
                            className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition duration-150 font-semibold ${
                                activeTab === 'current'
                                    ? 'border-[#3C50E0] text-[#3C50E0]'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            <Users size={16} />
                            في عطلة حالياً
                        </button>
                        <button
                            onClick={() => setActiveTab('reprise')}
                            className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition duration-150 font-semibold ${
                                activeTab === 'reprise'
                                    ? 'border-[#3C50E0] text-[#3C50E0]'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            <Calendar size={16} />
                            المطالبون باستئناف العمل اليوم
                        </button>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        {loading ? (
                            <div className="p-10 flex flex-col items-center justify-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3C50E0]"></div>
                                <p className="text-gray-400 text-sm mt-3">جاري تحميل البيانات...</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-right border-collapse">
                                    <thead>
                                        {/* 🛠️ الـ Headers مـقادين ومـرتبين كـيف الـملف اللي قـبل بـالتفصيل */}
                                        <tr className="bg-gray-50/70 border-b border-gray-100 text-gray-400 text-xs font-bold uppercase whitespace-nowrap">
                                            <th className="p-4 pr-6">الموظف</th>
                                            <th className="p-4">نوع الإجازة</th>
                                            <th className="p-4">تاريخ البدء</th>
                                            <th className="p-4">تاريخ الاستئناف</th>
                                            <th className="p-4">المعطيات الشخصية فالعطلة</th>
                                            <th className="p-4">الموظف النائب (REMPLAÇANT)</th>
                                            <th className="p-4 text-center pl-6">الإجراء / الوضعية</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50 text-gray-700">
                                        {finalDisplayData.length > 0 ? (
                                            finalDisplayData.map((req) => (
                                                <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                                                    {/* 1. الموظف */}
                                                    <td className="p-4 pr-6 font-medium text-[#1C2434]">
                                                        <div className="flex items-center gap-2">
                                                            <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                                                                <User size={14} />
                                                            </div>
                                                            <span>{req.employe?.nom_complet ?? '---'}</span>
                                                        </div>
                                                    </td>

                                                    {/* 2. نوع الإجازة */}
                                                    <td className="p-4">
                                                        <span className="font-semibold text-gray-600">
                                                            {req.type?.libelle ?? `نوع ${req.type_conge_id}`}
                                                        </span>
                                                    </td>

                                                    {/* 3. تاريخ البدء */}
                                                    <td className="p-4 whitespace-nowrap text-gray-500 text-xs">
                                                        <div className="flex items-center gap-1.5">
                                                            <Calendar size={14} className="text-gray-400" />
                                                            {req.date_debut}
                                                        </div>
                                                    </td>

                                                    {/* 4. تاريخ الاستئناف */}
                                                    <td className="p-4 whitespace-nowrap text-xs">
                                                        <div className="flex items-center gap-1.5 font-medium text-indigo-600">
                                                            <Calendar size={14} className="text-indigo-400" />
                                                            {req.date_reprise}
                                                        </div>
                                                    </td>

                                                    {/* 5. المعطيات الشخصية فالعطلة */}
                                                    <td className="p-4 max-w-[200px]">
                                                        <div className="space-y-1 text-xs text-gray-500">
                                                            <div className="flex items-center gap-1"><Phone size={12} /> {req.telephone_contact}</div>
                                                            <div className="flex items-center gap-1 truncate" title={req.adresse_pendant_conge}>
                                                                <MapPin size={12} /> {req.adresse_pendant_conge}
                                                            </div>
                                                        </div>
                                                    </td>

                                                    {/* 6. الموظف النائب (Remplaçant) */}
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

                                                    {/* 7. الإجراء / الوضعية */}
                                                    <td className="p-4 pl-6 text-center whitespace-nowrap">
                                                        {activeTab === 'current' ? (
                                                            <span className="px-3 py-1 rounded-md text-[11px] bg-emerald-50 border border-emerald-100 text-emerald-600 font-bold inline-block text-center min-w-[90px]">
                                                                في عطلة
                                                            </span>
                                                        ) : (
                                                            <div className="flex items-center justify-center gap-2">
                                                                <button
                                                                    onClick={() => handleConfirmReturn(req.id)}
                                                                    className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3 py-1.5 rounded-xl shadow-sm font-semibold transition duration-150"
                                                                >
                                                                    <CheckCircle size={14} />
                                                                    تأكيد العودة
                                                                </button>
                                                                
                                                                <button
                                                                    onClick={() => handleSendWhatsApp(req.telephone_contact, req.employe?.nom_complet, req.date_reprise)}
                                                                    className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1.5 rounded-xl shadow-sm font-semibold transition duration-150"
                                                                    title="تذكير عبر الواتساب"
                                                                >
                                                                    <MessageSquare size={14} />
                                                                    تذكير
                                                                </button>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7" className="p-12 text-center text-gray-400">
                                                    {searchTerm 
                                                        ? "لا توجد نتائج تطابق بحثك" 
                                                        : activeTab === 'current' 
                                                            ? "لا يوجد أي موظف في عطلة حالياً." 
                                                            : "لا توجد أي عودة مجدولة لتاريخ اليوم."
                                                    }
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
        </div>
    );
};

export default OnLeaveEmployees;