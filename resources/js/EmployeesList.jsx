// resources/js/EmployeesList.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const EmployeesList = () => {
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchEmployees = async () => {
            const token = localStorage.getItem('auth_token');
            const response = await axios.get('/api/employees', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEmployees(Array.isArray(response.data) ? response.data : []);
        };
        fetchEmployees();
    }, []);

    return (
        <div className="p-8 bg-gray-100 min-h-screen" dir="rtl">
            <button onClick={() => navigate('/admin-dashboard')} className="mb-4 text-blue-600 hover:underline">
                ← العودة للرئيسية
            </button>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-6 border-b flex justify-between items-center">
                    <h3 className="text-lg font-bold">قائمة الموظفين</h3>
                </div>
                <table className="w-full text-right">
                    <thead className="bg-gray-50 text-gray-500">
                        <tr>
                            <th className="px-6 py-4">رقم التأجير</th>
                            <th className="px-6 py-4">الاسم الكامل</th>
                            <th className="px-6 py-4">الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => (
                            <tr key={emp.id} className="border-b">
                                <td className="px-6 py-4">{emp.num_pension}</td>
                                <td className="px-6 py-4">{emp.nom_complet}</td>
                                <td className="px-6 py-4">
                                    <button className="text-blue-500 ml-2">✏️</button>
                                    <button className="text-red-500">🗑️</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EmployeesList;