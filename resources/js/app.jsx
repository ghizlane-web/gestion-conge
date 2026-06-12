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
import PendingRequests from './PendingRequests';
import OnLeaveEmployees from './OnLeaveEmployees';
import Profile from './Profile';
import EmployeeProfile from './EmployeeProfile';
import EmployeeRequests from './EmployeeRequests';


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
                <Route path="/admin-requests" element={
                    <ProtectedRoute allowedRole="admin">
                        {<PendingRequests />}
                    </ProtectedRoute>
                } />
                <Route path="/employees/on-leave" element={
                    <ProtectedRoute allowedRole="admin">
                        <OnLeaveEmployees />
                    </ProtectedRoute>
                } />
                <Route path="/profile" element={
                    <ProtectedRoute allowedRole="admin">
                        <Profile/>
                    </ProtectedRoute>}/>
                <Route path="/employee-profile" element={<EmployeeProfile/>} />
                <Route path="/employee-requests" element={
                    <ProtectedRoute allowedRole="employe">
                        <EmployeeRequests/>
                    </ProtectedRoute>}/>
                
            </Routes>
        </Router>
    );
}