import EmployeeNavbar from "./components/EmployeeNavbar";
import TopBanner from "./components/TopBanner";
import React, { useState } from 'react';

export default function EmployeDashboard() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="min-h-screen bg-gray-50">
            {/* البانر الفوقاني بنفس الطريقة */}
            <TopBanner search={searchTerm} setSearch={setSearchTerm} />

            {/* صف الـ Flexbox مقلوب بحال الأدمين باش النبار تشد ليمن والمحتوى ليسر */}
            <div className="flex flex-row-reverse" dir="rtl">
                
                {/* المحتوى الرئيسي للموظف */}
                <main className="flex-1 p-10">
                    <div className="mb-8 border-b border-gray-100 pb-5">
                        <h1 className="text-2xl font-bold text-[#1C2434]">لوحة التحكم</h1>
                        <p className="text-gray-500 mt-1">مرحباً بك في فضائك الخاص</p>
                    </div>
                    
                    {/* باقي محتوى الموظف هنا */}
                </main>

                {/* الـ Navbar ديال الموظف */}
                <EmployeeNavbar />
                
            </div>
        </div>
    );
}