import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import {
    LayoutDashboard,
    Users,
    FileText,
    LogOut,
    Plane,
    Settings
} from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // 🌟 درنا قيم افتراضية باينة باش نعرفو واش البيانات تعطلات ف التحميل
    const [user, setUser] = useState({
        nom_complet: 'جاري التحميل...',
        role: '...'
    });

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const token = localStorage.getItem('auth_token') || localStorage.getItem('token'); 
                if (!token) {
                    // يلا مكاينش توكن، نجيبو من localStorage القديم كاحتياط
                    setUser({
                        nom_complet: localStorage.getItem('user_name') || 'المسؤول',
                        role: localStorage.getItem('user_role') || 'مدير النظام'
                    });
                    return;
                }

                const response = await axios.get('/api/user-profile', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (response.data) {
                    // 💡 هنا درنا فحص لجميع المسميات الممكنة لي تقدر ترجعها الداتابيز
                    const fetchedName = response.data.nom_complet || response.data.name || response.data.nom || 'المسؤول';
                    const fetchedRole = response.data.role || response.data.poste || response.data.role_name || 'مدير النظام';
                    
                    setUser({
                        nom_complet: fetchedName,
                        role: fetchedRole
                    });
                }
            } catch (error) {
                console.error("Error fetching user profile:", error);
                // يلا وقع خطأ ف الـ API، ك نقراو اشنو كاين ف الـ localStorage باش مايبقاش خاوي
                setUser({ 
                    nom_complet: localStorage.getItem('user_name') || 'المسؤول', 
                    role: localStorage.getItem('user_role') || 'مدير النظام' 
                });
            }
        };

        fetchUserProfile();
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    const menuClass = (path) =>
        `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium cursor-pointer transition-all duration-200
        ${
            isActive(path)
                ? 'bg-[#313D4F] text-white shadow-md'
                : 'text-[#AAB4C8] hover:bg-[#313D4F] hover:text-white hover:scale-[1.02]'
        }`;

    return (
        <aside className="w-[290px] bg-[#1A2231] text-white h-screen sticky top-0 hidden lg:flex flex-col border-l border-[#2E3A47]">
            <div className="border-t border-[#2E3A47] p-5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/profile')} >
                        {/* الدائرة لي فيها أول حرف من الاسم */}
                        <div className="w-11 h-11 rounded-full bg-[#313D4F] flex items-center justify-center font-semibold text-white border border-[#3A4658]">
                            {user.nom_complet && user.nom_complet !== 'جاري التحميل...' 
                                ? user.nom_complet.charAt(0).toUpperCase() 
                                : 'A'}
                        </div>
                        <div>
                             {/* 👤 الاسم الحقيقي من الداتابيز */}
                             <h4 className="text-sm font-semibold text-white">
                                {user.nom_complet}
                             </h4>
                             {/* 💼 الدور أو المنصب الحقيقي من الداتابيز */}
                             <span className="text-xs text-[#AAB4C8]">{user.role}</span>
                        </div>
                    </div>
                     <button onClick={handleLogout} className="p-2 rounded-lg text-[#AAB4C8] hover:text-white hover:bg-[#313D4F] transition-all" title="تسجيل الخروج">
                          <LogOut size={18} />
                     </button>
                </div>
            </div>

            {/* Menu */}
            <div className="flex-1 px-5 py-7 overflow-y-auto">
                <p className="text-xs text-[#64748B] uppercase mb-4 tracking-[2px] px-2">
                    القائمة
                </p>

                <nav className="space-y-2">
                    <button onClick={() => navigate('/admin-dashboard')} className={menuClass('/admin-dashboard')}>
                        <LayoutDashboard size={20} />
                        لوحة التحكم
                    </button>

                    <button onClick={() => navigate('/admin-employees')} className={menuClass('/admin-employees')}>
                        <Users size={20} />
                        الموظفون
                    </button>

                    <button onClick={() => navigate('/admin-requests')} className={menuClass('/admin-requests')}>
                        <FileText size={20} />
                        الطلبات
                    </button>

                    <button onClick={() => navigate('/employees/on-leave')} className={menuClass('/employees/on-leave')}>
                        <Plane size={20} />
                        في عطلة حالياً
                    </button>

                    <button onClick={() => navigate('/admin-settings')} className={menuClass('/admin-settings')}>
                        <Settings size={20} />
                        الإعدادات
                    </button>
                </nav>
            </div>
        </aside>
    );
};

export default Navbar;