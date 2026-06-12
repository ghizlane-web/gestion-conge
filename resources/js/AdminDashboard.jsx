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
import TopBanner from './components/TopBanner';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const currentYear = new Date().getFullYear();

    const [stats, setStats] = useState({
        employeesCount: 0,
        pendingRequests: 0,
        onLeave: 0, // غنحسبوها ديناميكيا من الطلبات باش تكون حقيقية
        chartData: []
    });

    const [repriseNotificationCount, setRepriseNotificationCount] = useState(0);

    const calculateMonthlyStatsFromRequests = (requestsList) => {
        const monthsArabic = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const monthlyCounts = monthsArabic.map(m => ({ month: m, total: 0 }));

        if (!Array.isArray(requestsList)) return monthlyCounts;

        requestsList.forEach(req => {
            if (!req.date_debut) return;

            const dateParts = req.date_debut.split('-'); 
            if (dateParts.length < 2) return;

            const year = parseInt(dateParts[0], 10);
            const monthIndex = parseInt(dateParts[1], 10) - 1;

            if (year === currentYear && monthIndex >= 0 && monthIndex < 12) {
                monthlyCounts[monthIndex].total += 1;
            }
        });

        return monthlyCounts;
    };

    // 🛠️ دالة مصححة لحساب الإشعارات والموظفين لي في عطلة حالياً
    const processActiveLeavesStats = (requestsList) => {
        if (!Array.isArray(requestsList)) return { currentlyOnLeave: 0, todayNotifications: 0 };

        const today = new Date();
        const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

        let currentlyOnLeave = 0;
        let todayNotifications = 0;

        requestsList.forEach(req => {
            const isAccepted = req.statut === 'accepte' || req.statut === 'acceptee';
            if (!isAccepted || !req.date_debut || !req.date_reprise) return;

            // 1. حساب الموظفين لي في عطلة حالياً (اليوم محصور بين البدء والاستئناف)
            if (todayStr >= req.date_debut && todayStr < req.date_reprise) {
                currentlyOnLeave++;
            }

            // 2. حساب المطالبين بالعودة (تاريخ الاستئناف هو اليوم أو فات، ولم يؤكد العودة بعد)
            if (todayStr >= req.date_reprise && req.etat_retour !== 'retourne' && req.etat_retour !== 'confirmé') {
                todayNotifications++;
            }
        });

        return { currentlyOnLeave, todayNotifications };
    };

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem('auth_token');
                const headers = { Authorization: `Bearer ${token}` };

                // 1. جلب الإحصائيات العامة
                const statsRes = await axios.get('/api/dashboard-stats', { headers });
                
                // 2. جلب الطلبات
                const requestsRes = await axios.get('/api/demandes-conges', { headers });
                const allRequests = requestsRes.data?.data || requestsRes.data?.requests || requestsRes.data || [];

                // حساب الإحصائيات الشهرية للمبيان
                const computedChartData = calculateMonthlyStatsFromRequests(allRequests);
                
                // حساب الكونتور الحقيقي ديال العطل والإشعارات بناء على التواريخ الحالية
                const { currentlyOnLeave, todayNotifications } = processActiveLeavesStats(allRequests);

                setStats({
                    employeesCount: statsRes.data?.employeesCount || 0,
                    pendingRequests: statsRes.data?.pendingRequests || 0,
                    onLeave: currentlyOnLeave > 0 ? currentlyOnLeave : (statsRes.data?.onLeave || 0), 
                    chartData: computedChartData
                });

                setRepriseNotificationCount(todayNotifications);

            } catch (err) {
                console.error("Error fetching dashboard data:", err);
                setStats(prev => ({ ...prev, chartData: calculateMonthlyStatsFromRequests([]) }));
            }
        };

        fetchDashboardData();
    }, [currentYear]);

    // Navigation handlers
    const goToEmployees = () => navigate('/admin-employees');
    const goToPendingRequests = () => navigate('/admin-requests');
    const goToOnLeave = () => navigate('/employees/on-leave');

    return (
        <div className="min-h-screen bg-gray-50">
            <TopBanner search={searchTerm} setSearch={setSearchTerm} />

            <div className="flex flex-row-reverse" dir="rtl">
                <main className="flex-1 p-10">

                    {/* Page Title & Notification Icon */}
                    <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-5">
                        <div>
                            <h1 className="text-2xl font-bold text-[#1C2434]">
                                 لوحة التحكم
                            </h1>
                            <p className="text-gray-500 mt-1">
                               نظرة عامة على إحصائيات النظام 
                            </p>
                        </div>

                        {/* 🔔 أيقونة الإشعارات */}
                        <div className="relative">
                            <button 
                                onClick={goToOnLeave} 
                                className="p-3 bg-white rounded-xl shadow-sm border border-gray-200 text-gray-600 hover:text-[#3C50E0] hover:shadow-md transition duration-200 flex items-center justify-center"
                                title="تذكير الموظفين المطالبين بالعودة اليوم"
                            >
                                <Bell size={24} className={repriseNotificationCount > 0 ? "animate-swing text-red-500" : ""} />
                            </button>

                            {/* البادج الأحمر */}
                            {repriseNotificationCount > 0 && (
                                <span className="absolute -top-1.5 -left-1.5 min-w-[22px] h-[22px] bg-red-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center px-1 shadow-sm animate-bounce">
                                    {repriseNotificationCount}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
                        <div onClick={goToEmployees} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer">
                            <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mb-5">
                                <Users className="text-indigo-600" size={26} />
                            </div>
                            <h2 className="text-3xl font-bold text-[#1C2434]">{stats.employeesCount}</h2>
                            <p className="text-gray-500 mt-1">مجموع الموظفين</p>
                        </div>

                        <div onClick={goToPendingRequests} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer">
                            <div className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center mb-5">
                                <Clock3 className="text-amber-500" size={26} />
                            </div>
                            <h2 className="text-3xl font-bold text-[#1C2434]">{stats.pendingRequests}</h2>
                            <p className="text-gray-500 mt-1">الطلبات المعلقة</p>
                        </div>

                        <div onClick={goToOnLeave} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer">
                            <div className="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center mb-5">
                                <Plane className="text-emerald-500" size={26} />
                            </div>
                            <h2 className="text-3xl font-bold text-[#1C2434]">{stats.onLeave}</h2>
                            <p className="text-gray-500 mt-1">في عطلة حالياً</p>
                        </div>
                    </div>

                    {/* Chart Section */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-[#1C2434]">
                                تحليل العطل الشهرية لـ سنة {currentYear}
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                تطور الإحصائيات عبر الأشهر
                            </p>
                        </div>

                        <div className="h-[380px]" dir="ltr">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={stats.chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3C50E0" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3C50E0" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis 
                                        dataKey="month" 
                                        tick={{ fill: '#4B5563', fontSize: 12 }}
                                        tickLine={false}
                                    />
                                    <YAxis 
                                        allowDecimals={false}
                                        tick={{ fill: '#4B5563', fontSize: 12 }}
                                        tickLine={false}
                                    />
                                    <Tooltip 
                                        contentStyle={{ textAlign: 'right', borderRadius: '12px', borderColor: '#F3F4F6' }}
                                        labelFormatter={(label) => `الشهر: ${label}`}
                                        formatter={(value) => [`${value} طلبات`, 'إجمالي الإجازات']}
                                    />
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

                </main>
                <Navbar />
            </div>
        </div>
    );
};

export default AdminDashboard;