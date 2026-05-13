import React, { useState, useEffect } from 'react';
import axios from 'axios';

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import {
    Users,
    Clock3,
    Plane,
    Bell
} from 'lucide-react';

import Navbar from './components/Navbar';

const AdminDashboard = () => {

    const [stats, setStats] = useState({
        employeesCount: 0,
        pendingRequests: 0,
        onLeave: 0,
        chartData: []
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('auth_token');

                const response = await axios.get('/api/dashboard-stats', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setStats(response.data);

            } catch (err) {
                console.error(err);
            }
        };

        fetchStats();
    }, []);

    return (

        <div className="flex min-h-screen bg-[#F1F5F9]">

            {/* Sidebar */}
            <Navbar />

            {/* Main */}
            <main className="flex-1 overflow-y-auto">

                {/* Topbar */}
                <header className="h-[85px] bg-white border-b border-gray-200 px-10 flex items-center justify-between sticky top-0 z-40">

                    {/* Search */}
                    <div className="w-[350px] hidden md:block">
                        <input
                            type="text"
                            placeholder="بحث..."
                            className="w-full bg-[#F5F7FD] border border-gray-200 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-5">

                        <button className="relative w-11 h-11 rounded-full bg-[#F5F7FD] flex items-center justify-center">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>

                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <h4 className="font-semibold text-sm text-[#1C2434]">
                                    طوماس
                                </h4>

                                <p className="text-xs text-gray-500">
                                    مدير
                                </p>
                            </div>

                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                T
                            </div>
                        </div>

                    </div>

                </header>

                {/* Content */}
                <div className="p-8">

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

                        {/* Total employees */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

                            <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mb-5">
                                <Users className="text-indigo-600" size={28} />
                            </div>

                            <h2 className="text-3xl font-bold text-[#1C2434]">
                                {stats.employeesCount}
                            </h2>

                            <p className="text-gray-500 mt-1">
                                مجموع الموظفين
                            </p>

                        </div>

                        {/* Pending requests */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

                            <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mb-5">
                                <Clock3 className="text-amber-500" size={28} />
                            </div>

                            <h2 className="text-3xl font-bold text-[#1C2434]">
                                {stats.pendingRequests}
                            </h2>

                            <p className="text-gray-500 mt-1">
                                الطلبات المعلقة
                            </p>

                        </div>

                        {/* On leave */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

                            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5">
                                <Plane className="text-emerald-500" size={28} />
                            </div>

                            <h2 className="text-3xl font-bold text-[#1C2434]">
                                {stats.onLeave}
                            </h2>

                            <p className="text-gray-500 mt-1">
                                في عطلة
                            </p>

                        </div>

                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                        {/* Area Chart */}
                        <div className="xl:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

                            <div className="flex items-center justify-between mb-6">

                                <div>
                                    <h3 className="text-xl font-bold text-[#1C2434]">
                                        تحليل العطل
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1">
                                        الإحصائيات الشهرية
                                    </p>
                                </div>

                            </div>

                            <div className="h-[350px]">

                                <ResponsiveContainer width="100%" height="100%">

                                    <AreaChart data={stats.chartData}>

                                        <defs>
                                            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3C50E0" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="#3C50E0" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>

                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />

                                        <XAxis dataKey="month" />

                                        <YAxis />

                                        <Tooltip />

                                        <Area
                                            type="monotone"
                                            dataKey="total"
                                            stroke="#3C50E0"
                                            strokeWidth={3}
                                            fill="url(#colorTotal)"
                                        />

                                    </AreaChart>

                                </ResponsiveContainer>

                            </div>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
};

export default AdminDashboard;