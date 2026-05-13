import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {
    const token = localStorage.getItem('auth_token');
    const userRole = localStorage.getItem('user_role');

    // 1. Ila l-user ma-m-connectich ga3
    if (!token) {
        return <Navigate to="/" />;
    }

    // 2. Ila l-user m-connecti walakin ma-3andouch l-role l-mounasib
    if (allowedRole && userRole !== allowedRole) {
        return <Navigate to={userRole === 'admin' ? '/admin-dashboard' : '/employe-dashboard'} />;
    }

    return children;
};

export default ProtectedRoute;