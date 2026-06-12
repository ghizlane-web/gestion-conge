import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
    User, 
    Briefcase, 
    Hash, 
    Phone, 
    ShieldCheck, 
    Calendar, 
    Edit2, 
    Check, 
    X 
} from 'lucide-react';
import TopBanner from './components/TopBanner';
import EmployeeNavbar from './components/EmployeeNavbar';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [telephone, setTelephone] = useState('');
    const [editingPhone, setEditingPhone] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('auth_token') || localStorage.getItem('token');
            const response = await axios.get('/api/user-profile', {
                headers: { Authorization: `Bearer ${token}` }
            });

            setUser(response.data);
            setTelephone(response.data.telephone || '');
        } catch (error) {
            console.error("Error fetching employee profile:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdatePhone = async () => {
        setSaving(true);
        try {
            const token = localStorage.getItem('auth_token') || localStorage.getItem('token');
            await axios.put('/api/profile/telephone', 
                { telephone },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setUser((prev) => ({ ...prev, telephone }));
            setEditingPhone(false);
        } catch (error) {
            console.error("Error updating phone:", error);
            alert("حدث خطأ أثناء تحديث رقم الهاتف.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50/50">
            <TopBanner />

            <div className="flex flex-row-reverse" dir="rtl">
                <main className="flex-1 p-6 md:p-10 overflow-x-hidden">
                    
                    {loading ? (
                        <div className="bg-white rounded-2xl shadow-sm p-20 flex flex-col items-center justify-center border border-gray-100">
                            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#3C50E0]"></div>
                            <p className="text-gray-400 text-sm mt-4 font-medium">جاري تحميل حسابك الشخصي...</p>
                        </div>
                    ) : (
                        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            
                            {/* الـ Header الفوقاني للموظف بـ Gradient عصري وأنيق */}
                            <div className="relative bg-gradient-to-r from-[#1A2231] to-[#2d3a52] py-10 px-8 text-center md:text-right md:flex md:items-center md:gap-6">
                                <div className="w-28 h-28 mx-auto md:mx-0 rounded-full bg-[#313D4F] border-4 border-white/20 shadow-md flex items-center justify-center text-white text-4xl font-bold select-none">
                                    {user?.nom_complet?.charAt(0).toUpperCase()}
                                </div>

                                <div className="mt-4 md:mt-0 flex-1">
                                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                                        {user?.nom_complet}
                                    </h2> 
                                    <div className="mt-2 flex flex-wrap justify-center md:justify-start gap-2">
                                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#3C50E0] text-white text-xs font-semibold rounded-full shadow-sm">
                                            <Briefcase size={12} />
                                            موظف حساب شخصي
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* شبكة المعلومات والبيانات الشخصية والمهنية */}
                            <div className="p-8 md:p-10">
                                <div className="mb-8 border-b border-gray-100 pb-4">
                                    <h3 className="text-xl font-bold text-[#1C2434]">
                                        المعلومات الشخصية والمهنية
                                    </h3>
                                    <p className="text-gray-400 text-xs mt-0.5">تفاصيل الحساب الخاص بك داخل المنظومة الإدارية</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    
                                    {/* 1. الاسم الكامل */}
                                    <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                                        <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-600 mt-0.5">
                                            <User size={18} />
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs font-semibold mb-0.5">الاسم الكامل</p>
                                            <p className="text-base font-bold text-gray-800">{user?.nom_complet || '—'}</p>
                                        </div>
                                    </div>

                                    {/* 2. الإطار الحالي */}
                                    <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                                        <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-600 mt-0.5">
                                            <Briefcase size={18} />
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs font-semibold mb-0.5">الإطار الحالي</p>
                                            <p className="text-base font-bold text-gray-800">{user?.cadre_actuel || '—'}</p>
                                        </div>
                                    </div>

                                    {/* 3. رقم التأجير */}
                                    <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                                        <div className="p-2.5 bg-amber-50 rounded-lg text-amber-600 mt-0.5">
                                            <Hash size={18} />
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs font-semibold mb-0.5">رقم التأجير (PPR)</p>
                                            <p className="text-base font-bold text-gray-800 tracking-wider">{user?.num_pension || '—'}</p>
                                        </div>
                                    </div>

                                    {/* 4. رقم الهاتف (مع حقل تعديل ذكي) */}
                                    <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                                        <div className="p-2.5 bg-purple-50 rounded-lg text-purple-600 mt-0.5">
                                            <Phone size={18} />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-gray-400 text-xs font-semibold mb-0.5">رقم الهاتف</p>
                                            
                                            {editingPhone ? (
                                                <div className="flex items-center gap-2 mt-1">
                                                    <input
                                                        type="text"
                                                        value={telephone}
                                                        disabled={saving}
                                                        autoFocus
                                                        onChange={(e) => setTelephone(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') handleUpdatePhone();
                                                            if (e.key === 'Escape') setEditingPhone(false);
                                                        }}
                                                        className="flex-1 bg-white border border-indigo-200 focus:border-[#3C50E0] focus:ring-2 focus:ring-indigo-100 rounded-lg px-3 py-1.5 text-sm font-semibold outline-none transition"
                                                    />
                                                    <button 
                                                        onClick={handleUpdatePhone}
                                                        disabled={saving}
                                                        className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition shadow-sm"
                                                        title="حفظ"
                                                    >
                                                        <Check size={16} />
                                                    </button>
                                                    <button 
                                                        onClick={() => setEditingPhone(false)}
                                                        disabled={saving}
                                                        className="p-1.5 bg-gray-200 hover:bg-gray-300 text-gray-600 rounded-lg transition"
                                                        title="إلغاء"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-between group mt-0.5">
                                                    <p className="text-base font-bold text-gray-800 tracking-wide">
                                                        {telephone || 'لا يوجد رقم مسجل'}
                                                    </p>
                                                    <button 
                                                        onClick={() => setEditingPhone(true)}
                                                        className="text-gray-400 hover:text-[#3C50E0] p-1 rounded-md hover:bg-white transition opacity-0 group-hover:opacity-100 focus:opacity-100"
                                                        title="تعديل رقم الهاتف"
                                                    >
                                                        <Edit2 size={14} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* 5. الدور */}
                                    <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                                        <div className="p-2.5 bg-blue-50 rounded-lg text-blue-600 mt-0.5">
                                            <ShieldCheck size={18} />
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs font-semibold mb-0.5">نوع الحساب / الدور</p>
                                            <p className="text-base font-bold text-gray-800">
                                                {user?.role === 'admin' ? 'مدير الصلاحيات' : 'حساب موظف (Employee)'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* 6. تاريخ إنشاء الحساب */}
                                    <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                                        <div className="p-2.5 bg-rose-50 rounded-lg text-rose-600 mt-0.5">
                                            <Calendar size={18} />
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs font-semibold mb-0.5">تاريخ التسجيل بالمنصة</p>
                                            <p className="text-base font-bold text-gray-800">
                                                {user?.created_at
                                                    ? new Date(user.created_at).toLocaleDateString('fr-FR', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                      })
                                                    : '—'}
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>
                    )}
                </main>

                <EmployeeNavbar />
            </div>
        </div>
    );
};

export default Profile;