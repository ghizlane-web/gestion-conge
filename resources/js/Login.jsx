import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Lock, User, AlertCircle } from 'lucide-react';
import TopBanner from './components/TopBanner'; // استيراد البانر ديالك

const Login = () => {
    const [numPension, setNumPension] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await axios.post('/api/login', {
                num_pension: numPension,
                password: password
            });

            const { token, role, employe } = response.data;

            localStorage.setItem('auth_token', token);
            localStorage.setItem('user_role', role);
            localStorage.setItem('employe_id', employe.id);
            localStorage.setItem('user_name', employe.nom_complet);
            localStorage.setItem('user_phone', employe.telephone);

            if (role === 'admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/employe-dashboard');
            }

        } catch (err) {
            setError('رقم التأجير أو كلمة السر خاطئة، يرجى المحاولة مرة أخرى.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F1F5F9] flex flex-col justify-between" dir="rtl">
            
            {/* عيطنا للـ TopBanner ديالك وصيفطنا ليه true باش يحيد خانة البحث */}
            <TopBanner isLoginPage={true} />

            {/* القسم الأوسط: كارت تسجيل الدخول */}
            <main className="flex-1 flex items-center justify-center p-4 my-6">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
                    
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-[#1C2434] mb-2">
                            تسجيل الدخول
                        </h2>
                        <p className="text-sm text-gray-500">
                            مرحباً بك، يرجى إدخال بياناتك للولوج إلى النظام
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border-r-4 border-red-500 rounded-lg flex items-center gap-3">
                            <AlertCircle className="text-red-500 flex-shrink-0" size={20} />
                            <p className="text-sm text-red-700 font-medium">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                رقم التأجير
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                                    <User size={18} />
                                </div>
                                <input
                                    type="text"
                                    value={numPension}
                                    onChange={(e) => setNumPension(e.target.value)}
                                    className="w-full pr-10 pl-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3C50E0] focus:bg-white transition text-sm"
                                    placeholder="أدخل رقم التأجير الخاص بك"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                كلمة السر
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pr-10 pl-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3C50E0] focus:bg-white transition text-sm"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-2 py-3 px-4 bg-[#3C50E0] hover:bg-[#2e3fb4] text-white font-semibold rounded-xl shadow-md transition duration-200 text-sm flex items-center justify-center disabled:opacity-70"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                'دخول'
                            )}
                        </button>

                    </form>

                </div>
            </main>

            {/* الفوتر السفلي */}
            <footer className="w-full text-center py-4 bg-white border-t border-gray-100 text-xs text-gray-400">
                TailAdmin © {new Date().getFullYear()} - تسيير العطل والإجازات | المحكمة الابتدائية بالقنيطرة
            </footer>
        </div>
    );
};

export default Login;