import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import HMDashboard from './pages/HMDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import StudentAttendance from './pages/StudentAttendance';
import StudentFees from './pages/StudentFees';
import TeacherAnalytics from './pages/TeacherAnalytics';
import StudentAnalytics from './pages/StudentAnalytics';
import StudentProfile from './pages/StudentProfile';
import ClassManagement from './pages/ClassManagement';
import Bypass from './pages/Bypass';
import SupabaseTest from './pages/SupabaseTest';
import Layout from './components/Layout';
import './index.css';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, token } = useAuth();
    if (!token) return <Navigate to="/login" />;
    if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;
    return children;
};

const DashboardRedirect = () => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" />;
    if (user.role === 'HM') return <Navigate to="/hm" />;
    if (user.role === 'Teacher') return <Navigate to="/teacher" />;
    return <Navigate to="/student" />;
};

// Role-aware analytics component
const AnalyticsPage = () => {
    const { user } = useAuth();
    if (user.role === 'Teacher') return <TeacherAnalytics />;
    return <StudentAnalytics />;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/bypass" element={<Bypass />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/supabase" element={<Layout><SupabaseTest /></Layout>} />
                    
                    <Route path="/hm" element={
                        <ProtectedRoute allowedRoles={['HM']}>
                            <Layout><HMDashboard /></Layout>
                        </ProtectedRoute>
                    } />
                    
                    <Route path="/teacher" element={
                        <ProtectedRoute allowedRoles={['Teacher']}>
                            <Layout><TeacherDashboard /></Layout>
                        </ProtectedRoute>
                    } />
                    
                    <Route path="/teacher/grid" element={
                        <ProtectedRoute allowedRoles={['Teacher']}>
                            <Layout><ClassManagement /></Layout>
                        </ProtectedRoute>
                    } />
                    
                    <Route path="/student" element={
                        <ProtectedRoute allowedRoles={['Student']}>
                            <Layout><StudentDashboard /></Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/attendance" element={
                        <ProtectedRoute allowedRoles={['Student']}>
                            <Layout><StudentAttendance /></Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/fees" element={
                        <ProtectedRoute allowedRoles={['Student']}>
                            <Layout><StudentFees /></Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/analytics" element={
                        <ProtectedRoute allowedRoles={['Teacher', 'Student']}>
                            <Layout><AnalyticsPage /></Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/profile" element={
                        <ProtectedRoute allowedRoles={['Student']}>
                            <Layout><StudentProfile /></Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/hm/student/:rollNo" element={
                        <ProtectedRoute allowedRoles={['HM']}>
                            <Layout><StudentProfile /></Layout>
                        </ProtectedRoute>
                    } />

                    <Route path="/" element={<DashboardRedirect />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
