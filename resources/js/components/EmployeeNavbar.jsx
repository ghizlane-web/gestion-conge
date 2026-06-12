import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import {
    LayoutDashboard,
    FileText,
    Plane,
    User,
    LogOut,
    Settings
} from 'lucide-react';

const EmployeeNavbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [user, setUser] = useState({
        nom_complet: 'تحميل...',
        role: 'موظف'
    });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('auth_token');
                if (!token) return;

                const res = await axios.get('/api/user-profile', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                setUser({
                    nom_complet: res.data?.nom_complet || res.data?.name || 'موظف',
                    role: res.data?.role || 'موظف'
                });

            } catch (err) {
                console.error(err);
            }
        };

        fetchUser();
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    const linkClass = (path) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition w-full
        ${isActive(path)
            ? 'bg-[#3C50E0] text-white'
            : 'text-gray-400 hover:bg-[#2A3447] hover:text-white'
        }`;

    return (
        <aside className="w-[280px] min-h-[calc(100vh-80px)] bg-[#1A2231] text-white hidden lg:flex flex-col border-l border-[#2E3A47]"  dir="rtl">
            {/* USER INFO */}
            <div className="p-5 border-b border-[#2E3A47]">
    <div className="flex items-center justify-between">

        <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate('/employee-profile')}
        >
            <div className="w-11 h-11 rounded-full bg-[#3C50E0] flex items-center justify-center font-bold">
                {user.nom_complet?.charAt(0)?.toUpperCase()}
            </div>

            <div className="text-right">
                <h3 className="text-sm font-semibold">
                    {user.nom_complet}
                </h3>
                <p className="text-xs text-gray-400">
                    {user.role}
                </p>
            </div>
        </div>

        <button onClick={handleLogout}>
            <LogOut size={18} className="text-gray-400 hover:text-white" />
        </button>

    </div>
</div>
            {/* MENU */}
            <div className="flex-1 px-4 py-6 space-y-2 text-right">
                <p className="text-xs text-gray-500 mb-3 px-2 tracking-widest">
                    القائمة
                </p>

                <button
                    onClick={() => navigate('/employe-dashboard')}
                    className={linkClass('/employee-dashboard')}
                >
                    <LayoutDashboard size={20} />
                    لوحة التحكم
                </button>

                <button
                    onClick={() => navigate('/employee-requests')}
                    className={linkClass('/employee-requests')}
                >
                    <FileText size={20} />
                    طلباتي
                </button>

                <button
                    onClick={() => navigate('/employee-leave')}
                    className={linkClass('/employee-leave')}
                >
                    <Plane size={20} />
                    الإجازات
                </button>

                <button
                    onClick={() => navigate('/employee-profile')}
                    className={linkClass('/employee-profile')}
                >
                    <User size={20} />
                    الملف الشخصي
                </button>

                <button
                    onClick={() => navigate('/employee-settings')}
                    className={linkClass('/employee-settings')}
                >
                    <Settings size={20} />
                    الإعدادات
                </button>
            </div>
        </aside>
    );
};

export default EmployeeNavbar;