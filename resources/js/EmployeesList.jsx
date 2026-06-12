import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import TopBanner from './components/TopBanner';
import { UserPlus, X } from 'lucide-react'; 


const EmployeesList = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    
    // حالات الـ Modal والـ Form الجديدة
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newEmp, setNewEmp] = useState({
        nom_complet: '',
        cadre_actuel: '',
        num_pension: '',
        telephone: '',
        password: 'password123' // كلمة سر افتراضية
    });

    // ================= FETCH EMPLOYEES =================
    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await axios.get('/api/employees', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEmployees(response.data?.data || response.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // ================= ADD EMPLOYEE =================
    const handleAddEmployee = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('auth_token');
            const response = await axios.post('/api/employees', newEmp, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // إضافة الموظف الجديد للجدول مباشرة
            // نأخذ الموظف الراجع من السيرفر أو نستخدم البيانات اللي صيفطنا
            const createdEmp = response.data?.employee || response.data || { ...newEmp, id: Date.now() };
            setEmployees(prev => [createdEmp, ...prev]);
            
            // إعادة تصفير الفورم وإغلاق الـ Modal
            setNewEmp({ nom_complet: '', cadre_actuel: '', num_pension: '', telephone: '', password: 'password123' });
            setIsModalOpen(false);
            setSearch('');
            alert("تم إضافة الموظف بنجاح");
        } catch (error) {
            alert(error.response?.data?.message || "وقع مشكل أثناء إضافة الموظف");
        }
    };

    // ================= EDIT ONLY cadre_actuel =================
    const handleEditCadre = async (emp) => {
        const newCadre = prompt("دخل الإطار الجديد", emp.cadre_actuel);
        if (!newCadre) return;

        try {
            const token = localStorage.getItem('auth_token');
            await axios.put(`/api/employees/${emp.id}`, { cadre_actuel: newCadre }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setEmployees(prev =>
                prev.map(e => e.id === emp.id ? { ...e, cadre_actuel: newCadre } : e)
            );
        } catch (error) {
            alert(error.response?.data?.message || "وقع مشكل فالتعديل");
        }
    };

    // ================= DELETE EMPLOYEE =================
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("هل أنت متأكد من رغبتك في حذف هذا الموظف نهائياً؟");
        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem('auth_token');
            await axios.delete(`/api/employees/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEmployees(prev => prev.filter(emp => emp.id !== id));
            alert("تم حذف الموظف بنجاح");
        } catch (error) {
            alert(error.response?.data?.message || "وقع مشكل أثناء محاولة الحذف");
        }
    };
    const filteredEmployees = employees.filter(emp =>
        emp.nom_complet.toLowerCase().includes(search.toLowerCase()) ||
        emp.num_pension.toString().includes(search)
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <TopBanner
             search={search}
             setSearch={setSearch}
            />

            <div className="flex flex-row-reverse" dir="rtl">
                <main className="flex-1 p-10">
                    
                    {/* الهيدر الفوقاني: فيه العنوان + زر الإضافة */}
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-bold text-[#1C2434]">
                            لائحة الموظفين
                        </h1>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-[#3C50E0] hover:bg-[#2e3fb4] text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm transition"
                        >
                            <UserPlus size={18} />
                            إضافة موظف جديد
                        </button>
                    </div>

                    {/* TABLE */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
                        {loading ? (
                            <div className="p-6 text-gray-500">جاري التحميل...</div>
                        ) : (
                            <table className="w-full text-sm text-right">
                                <thead className="bg-gray-50 text-gray-600">
                                    <tr>
                                        <th className="p-4">الاسم الكامل</th>
                                        <th className="p-4">الإطار الحالي</th>
                                        <th className="p-4">رقم التأجير</th>
                                        <th className="p-4">الهاتف</th>
                                        <th className="p-4">الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredEmployees.length > 0 ? (
                                        filteredEmployees.map(emp => (
                                            <tr key={emp.id} onClick={() => {setSelectedEmployee(emp); setIsDetailOpen(true);}} className="border-t hover:bg-indigo-50 cursor-pointer transition duration-200">
                                                <td className="p-4 font-medium">{emp.nom_complet}</td>
                                                <td className="p-4">{emp.cadre_actuel}</td>
                                                <td className="p-4">{emp.num_pension}</td>
                                                <td className="p-4">{emp.telephone}</td>                                                
                                                <td className="p-4 flex gap-3">
                                                    <button onClick={(e) => { e.stopPropagation(); handleEditCadre(emp);}} className="text-blue-500 hover:scale-110 transition">✏️</button>
                                                    <button onClick={(e) => { e.stopPropagation(); handleDelete(emp.id);}} className="text-red-500 hover:scale-110 transition">🗑️</button>
                                                </td>
                                
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="p-6 text-center text-gray-500">لا يوجد موظفون</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                </main>

                <Navbar />
            </div>

            {/* ================= MODAL DIAL POPUP ================= */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4" dir="rtl">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 w-full max-w-md overflow-hidden animate-fade-in">
                        
                        {/* رأس المودال */}
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-[#1C2434]">إضافة موظف جديد للنظام</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition">
                                <X size={20} />
                            </button>
                        </div>

                        {/* فورم الإدخال */}
                        <form onSubmit={handleAddEmployee} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">الاسم الكامل</label>
                                <input
                                    type="text" required
                                    value={newEmp.nom_complet}
                                    onChange={e => setNewEmp({...newEmp, nom_complet: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3C50E0] text-sm"
                                    placeholder="مثال: محمد العلمي"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">الإطار الحالي</label>
                                <input
                                    type="text" required
                                    value={newEmp.cadre_actuel}
                                    onChange={e => setNewEmp({...newEmp, cadre_actuel: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3C50E0] text-sm"
                                    placeholder="مثال: منتدب قضائي"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">رقم التأجير (Unique)</label>
                                <input
                                    type="text" required
                                    value={newEmp.num_pension}
                                    onChange={e => setNewEmp({...newEmp, num_pension: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3C50E0] text-sm"
                                    placeholder="مثال: 123456"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">رقم الهاتف</label>
                                <input
                                    type="text" required
                                    value={newEmp.telephone}
                                    onChange={e => setNewEmp({...newEmp, telephone: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3C50E0] text-sm"
                                    placeholder="مثال: 06XXXXXXXX"
                                />
                            </div>

                            {/* أزرار التحكم */}
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="submit"
                                    className="flex-1 py-2.5 bg-[#3C50E0] hover:bg-[#2e3fb4] text-white font-semibold rounded-xl text-sm transition shadow-sm"
                                >
                                    حفظ الموظف
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-sm transition"
                                >
                                    إلغاء
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {/* ================= EMPLOYEE DETAILS MODAL ================= */}
            {isDetailOpen && selectedEmployee && ( 
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden">
                         {/* HEADER */}
                        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-4 flex justify-between items-center"> 
                            <h2 className="font-bold">👤 تفاصيل الموظف</h2> 
                            <button onClick={() => setIsDetailOpen(false)}> 
                                <X />
                            </button>
                        </div> 
                         {/* BODY */}
                        <div className="p-6 grid grid-cols-2 gap-4 text-sm">
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p>الاسم الكامل</p>
                                <b>{selectedEmployee.nom_complet}</b>
                            </div> 
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p>الإطار</p>
                                <b>{selectedEmployee.cadre_actuel}</b>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p>رقم التأجير</p>
                                <b>{selectedEmployee.num_pension}</b>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p>الهاتف</p>
                                <b>{selectedEmployee.telephone}</b>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg col-span-2">
                                <p>الدور</p>
                                <b>{selectedEmployee.role}</b>
                            </div>
                           
                </div>
                <div className="p-4 border-t flex justify-end">
                    <button onClick={() => setIsDetailOpen(false)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg">
                    إغلاق
                    </button>
                </div>

            </div>
        </div>
        )}
        </div>
    );
};

export default EmployeesList;