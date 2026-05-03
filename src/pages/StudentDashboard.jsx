import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';
import { 
    Users, 
    TrendingUp, 
    BookOpen, 
    CreditCard, 
    AlertTriangle,
    Loader2,
    Calendar,
    ArrowRight
} from 'lucide-react';

const StatCard = ({ title, value, subValue, icon: Icon, color }) => (
    <div className="glass-card animate-slide-up" style={{ flex: 1, minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-dim)' }}>{title}</h3>
            <div style={{ color }}>
                <Icon size={24} />
            </div>
        </div>
        <div>
            <div style={{ fontSize: '2.5rem', fontWeight: '900', color: 'white' }}>{value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>{subValue}</div>
        </div>
    </div>
);

const StudentDashboard = () => {
    const { user, logout } = useAuth();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchData = useCallback(async () => {
        if (!user?.rollNo) {
            setError('Login session invalid. Missing Roll Number.');
            setLoading(false);
            return;
        }
        try {
            // Fetch basic dashboard data (student, fees, results) from mock backend
            const res = await axios.get(`http://localhost:5000/api/student/dashboard/${user.rollNo}`);
            
            // Fetch live attendance from Supabase
            const { data: attData, error: attError } = await supabase
                .from('attendance')
                .select('*')
                .eq('rollNo', user.rollNo)
                .order('date', { ascending: false });

            if (attError) throw attError;

            // Merge attendance into the data object
            const mergedData = {
                ...res.data,
                attendance: {
                    ...res.data.attendance,
                    records: attData || [],
                    // Recalculate percentage if needed, or keep mock for now
                    present: attData ? attData.filter(r => r.status === 'Present').length : 0,
                    total: attData ? attData.length : 0,
                    percentage: attData && attData.length > 0 
                        ? Math.round((attData.filter(r => r.status === 'Present').length / attData.length) * 100) 
                        : 0
                }
            };

            setData(mergedData);
            setError('');
        } catch (err) {
            console.error("Error fetching data:", err);
            setError(err.response?.data?.message || err.message || 'Failed to load your records. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [user?.rollNo]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh', flexDirection: 'column', gap: '1rem' }}>
            <Loader2 className="animate-spin" size={48} color="var(--primary)" />
            <div style={{ color: 'var(--text-dim)', fontWeight: '600' }}>Syncing your records...</div>
        </div>
    );

    if (error) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh', padding: '2rem' }}>
            <div className="glass-card" style={{ maxWidth: '400px', textAlign: 'center' }}>
                <AlertTriangle size={48} color="var(--accent-red)" style={{ marginBottom: '1.5rem' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>Sync Error</h3>
                <p style={{ color: 'var(--text-dim)', marginBottom: '2rem' }}>{error}</p>
                <button className="btn-glass" onClick={() => window.location.reload()}>Retry Sync</button>
            </div>
        </div>
    );

    const { student, results, attendance, fees } = data;
    const pendingFees = fees.filter(f => f.remainingFees > 0).reduce((acc, f) => acc + f.remainingFees, 0);

    return (
        <div className="student-panel" style={{ padding: '0 0 4rem 0' }}>
            {/* Header */}
            <header style={{ 
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                marginBottom: '3rem', padding: '1.5rem 0', borderBottom: '1px solid var(--glass-border)' 
            }}>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '900' }}>MY <span style={{ color: 'var(--primary)' }}>ACADEMICS</span></h1>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Roll Number: {student.rollNo}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div className="glass-card" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <User size={18} color="white" />
                        </div>
                        <span style={{ fontWeight: '700' }}>{student.name}</span>
                    </div>
                </div>
            </header>

            {/* Overdue Banner */}
            {pendingFees > 0 && (
                <div className="banner-overdue animate-pulse" style={{ marginBottom: '2rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--accent-red)', borderRadius: '12px', color: 'var(--accent-red)', fontWeight: '800', textAlign: 'center', fontSize: '0.9rem' }}>
                    ⚠️ ATTENTION: YOU HAVE ₹{pendingFees} PENDING DUES. PLEASE VISIT HM OFFICE.
                </div>
            )}

            {/* Stats Grid */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
                <StatCard 
                    title="Overall Attendance" 
                    value={`${attendance.percentage}%`} 
                    subValue={`${attendance.present} Present / ${attendance.total} Total Days`}
                    icon={Calendar}
                    color="var(--accent-green)"
                />
                <StatCard 
                    title="Performance Index" 
                    value={`${student.focusPercentage}%`} 
                    subValue={`${student.progressPercentage >= 0 ? '+' : ''}${student.progressPercentage}% trend last month`}
                    icon={TrendingUp}
                    color="var(--primary)"
                />
                <StatCard 
                    title="Exam Results" 
                    value={results.length > 0 ? `${results[results.length-1].percentage}%` : 'N/A'} 
                    subValue={results.length > 0 ? `Latest: ${results[results.length-1].examType}` : 'No results recorded'}
                    icon={BookOpen}
                    color="var(--secondary)"
                />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                
                {/* Recent Attendance */}
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Calendar size={20} color="var(--accent-green)" /> Recent Activity
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {attendance.records.length > 0 ? attendance.records.map((rec, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', alignItems: 'center' }}>
                                <span style={{ fontWeight: '600' }}>{new Date(rec.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                                <span style={{ 
                                    padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '0.75rem', fontWeight: '800',
                                    background: rec.status === 'Present' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                    color: rec.status === 'Present' ? 'var(--accent-green)' : 'var(--accent-red)'
                                }}>{rec.status.toUpperCase()}</span>
                            </div>
                        )) : <div style={{ color: 'var(--text-dim)', textAlign: 'center', padding: '2rem' }}>No attendance records found</div>}
                    </div>
                </div>

                {/* Fees History */}
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <CreditCard size={20} color="#f59e0b" /> Fees Ledger
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {fees.length > 0 ? fees.map((fee, i) => (
                            <div key={i} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', borderLeft: `4px solid ${fee.remainingFees === 0 ? 'var(--accent-green)' : 'var(--accent-red)'}` }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontWeight: '800' }}>{fee.month}</span>
                                    <span style={{ color: fee.remainingFees === 0 ? 'var(--accent-green)' : 'var(--accent-red)', fontWeight: '900' }}>
                                        {fee.remainingFees === 0 ? 'PAID' : `₹${fee.remainingFees} DUE`}
                                    </span>
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                                    Total: ₹{fee.totalFees} | Paid: ₹{fee.paidFees}
                                </div>
                            </div>
                        )) : <div style={{ color: 'var(--text-dim)', textAlign: 'center', padding: '2rem' }}>No fee records found</div>}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StudentDashboard;
