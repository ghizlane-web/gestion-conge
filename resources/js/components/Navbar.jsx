// Navbar.jsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    FileText,
    LogOut,
    Bell,
    Settings
} from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const userName = localStorage.getItem('user_name');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    const menuClass = (path) =>
        `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-medium
        ${
            isActive(path)
                ? 'bg-[#313D4F] text-white shadow-lg'
                : 'text-[#AAB4C8] hover:bg-[#2A3441] hover:text-white'
        }`;

    return (
        <aside className="w-[290px] bg-[#1A2231] text-white h-screen sticky top-0 hidden lg:flex flex-col border-r border-[#2E3A47]">

            {/* Logo */}
            <div className="px-7 py-6 border-b border-[#2E3A47] flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-500/20">
                    RH
                </div>

                <div>
                    <h2 className="text-xl font-bold">TailAdmin</h2>
                    <p className="text-xs text-[#8A99AF]">تسيير العطل</p>
                </div>
            </div>

            {/* Menu */}
            <div className="flex-1 px-5 py-7 overflow-y-auto">

                <p className="text-xs text-[#64748B] uppercase mb-4 tracking-[2px] px-2">
                    القائمة
                </p>

                <nav className="space-y-2">

                    <button
                        onClick={() => navigate('/admin-dashboard')}
                        className={menuClass('/admin-dashboard')}
                    >
                        <LayoutDashboard size={20} />
                        لوحة التحكم
                    </button>

                    <button
                        onClick={() => navigate('/admin-employees')}
                        className={menuClass('/admin-employees')}
                    >
                        <Users size={20} />
                        الموظفون
                    </button>

                    <button
                        onClick={() => navigate('/admin-requests')}
                        className={menuClass('/admin-requests')}
                    >
                        <FileText size={20} />
                        الطلبات
                    </button>

                    <button
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#AAB4C8] hover:bg-[#2A3441] hover:text-white transition-all"
                    >
                        <Bell size={20} />
                        الإشعارات
                    </button>

                    <button
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#AAB4C8] hover:bg-[#2A3441] hover:text-white transition-all"
                    >
                        <Settings size={20} />
                        الإعدادات
                    </button>

                </nav>
            </div>

            {/* User */}
            <div className="border-t border-[#2E3A47] p-5">

                <div className="flex items-center gap-3 mb-5">

                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white">
                        {userName ? userName.charAt(0).toUpperCase() : 'A'}
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold">
                            {userName || 'المسؤول'}
                        </h4>

                        <p className="text-xs text-[#8A99AF]">
                            مدير النظام
                        </p>
                    </div>

                </div>

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 transition-all font-semibold"
                >
                    <LogOut size={18} />
                    تسجيل الخروج
                </button>

            </div>
        </aside>
    );
};

export default Navbar;