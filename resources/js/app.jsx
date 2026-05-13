import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Login';
import AdminDashboard from './AdminDashboard';
import EmployeDashboard from './EmployeDashboard';
import ProtectedRoute from './ProtectedRoute';
import EmployeesList from './EmployeesList';
import '../css/app.css';

const container = document.getElementById('app');

// Had l-ligne mohemma: k-t-akad blli ma-faytch l-React t-creeya
if (container && !container._reactRootContainer) {
    const root = createRoot(container);
    root.render(
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/admin-dashboard" element={
                    <ProtectedRoute allowedRole="admin">
                        <AdminDashboard />
                    </ProtectedRoute>
                } />
                <Route path="/employe-dashboard" element={
                    <ProtectedRoute allowedRole="employe">
                        <EmployeDashboard />
                    </ProtectedRoute>
                } />
            
                <Route path="/admin-employees" element={
                    <ProtectedRoute allowedRole="admin">
                        <EmployeesList />
                    </ProtectedRoute>} />
            </Routes>
        </Router>
    );
}