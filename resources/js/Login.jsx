import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [numPension, setNumPension] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

   const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await axios.post('/api/login', {
                num_pension: numPension,
                password: password
            });

            const { token, role } = response.data;

            // Khbi l-token u l-role
            localStorage.setItem('auth_token', token);
            localStorage.setItem('user_role', role);

            // Redirection 3la hsab l-role
            if (role === 'admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/employe-dashboard');
            }

        } catch (err) {
            setError('رقم التأجير أو كلمة السر خاطئة');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
            <form onSubmit={handleLogin} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
                <h2>تسجيل الدخول</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <div>
                    <label>رقم التأجير:</label><br/>
                    <input type="text" value={numPension} onChange={(e) => setNumPension(e.target.value)} required />
                </div>
                <br/>
                <div>
                    <label>كلمة السر:</label><br/>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <br/>
                <button type="submit">دخول</button>
            </form>
        </div>
    );
};

export default Login;