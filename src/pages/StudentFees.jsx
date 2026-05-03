import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft, CreditCard, CheckCircle, AlertTriangle, Clock, IndianRupee } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const StudentFees = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [fees, setFees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFees = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/student/profile/${user.id}`);
                setFees(res.data.fees || []);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching fees:', err);
                setLoading(false);
            }
        };
        fetchFees();
    }, [user.id]);

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
            <div className="animate-fade" style={{ color: 'var(--text-dim)' }}>Loading fee records...</div>
        </div>
    );

    // Calculate totals based on new schema
    // Assume fees is an array of fee records. The totalFees and remainingFees can be taken from the latest record (fees[0] if sorted desc).
    // Or we simply sum paidFees if totalFees is constant per year, but the requested schema allows multiple records.
    const latestFee = fees.length > 0 ? fees[0] : null;
    const totalFees = latestFee ? latestFee.totalFees : 0;
    const totalPaid = fees.reduce((sum, f) => sum + (f.paidFees || 0), 0);
    const totalDues = latestFee ? latestFee.remainingFees : 0;
    
    // We don't have overdue status implicitly anymore, but we can check remainingFees > 0
    const overdueCount = latestFee && latestFee.remainingFees > 0 ? 1 : 0;

    const getStatusStyle = (remaining) => {
        if (remaining === 0) {
            return { text: 'Paid', bg: 'rgba(16, 185, 129, 0.1)', border: 'var(--accent-green)', color: 'var(--accent-green)', icon: <CheckCircle size={14} /> };
        } else if (remaining > 0) {
            return { text: 'Due', bg: 'rgba(239, 68, 68, 0.1)', border: 'var(--accent-red)', color: 'var(--accent-red)', icon: <AlertTriangle size={14} /> };
        }
        return { text: 'Pending', bg: 'rgba(255,255,255,0.05)', border: 'var(--glass-border)', color: 'var(--text-dim)', icon: null };
    };

    return (
        <div className="animate-fade">

            {/* Header */}
            <header style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                <button onClick={() => navigate(-1)} className="btn-back">
                    <ChevronLeft size={24} />
                </button>
                <div>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '800', lineHeight: 1 }}>Fee Records</h2>
                    <p style={{ color: 'var(--primary)', fontWeight: '600', marginTop: '0.4rem' }}>Academic Year 2025-26</p>
                </div>
            </header>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                
                {/* Total Fees */}
                <div className="glass-card" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                        position: 'absolute', top: '-20px', right: '-20px',
                        width: '80px', height: '80px', borderRadius: '50%',
                        background: 'rgba(6, 182, 212, 0.08)'
                    }} />
                    <CreditCard size={22} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Fees</p>
                    <p style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-main)', marginTop: '0.25rem' }}>
                        <span style={{ fontSize: '1rem', color: 'var(--text-dim)' }}>₹</span> {totalFees.toLocaleString('en-IN')}
                    </p>
                </div>

                {/* Total Paid */}
                <div className="glass-card" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                        position: 'absolute', top: '-20px', right: '-20px',
                        width: '80px', height: '80px', borderRadius: '50%',
                        background: 'rgba(16, 185, 129, 0.08)'
                    }} />
                    <CheckCircle size={22} color="var(--accent-green)" style={{ marginBottom: '0.75rem' }} />
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Paid</p>
                    <p style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--accent-green)', marginTop: '0.25rem' }}>
                        <span style={{ fontSize: '1rem', color: 'var(--text-dim)' }}>₹</span> {totalPaid.toLocaleString('en-IN')}
                    </p>
                </div>

                {/* Dues */}
                <div className="glass-card" style={{
                    padding: '1.5rem', position: 'relative', overflow: 'hidden',
                    border: totalDues > 0 ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid var(--glass-border)'
                }}>
                    <div style={{
                        position: 'absolute', top: '-20px', right: '-20px',
                        width: '80px', height: '80px', borderRadius: '50%',
                        background: totalDues > 0 ? 'rgba(239, 68, 68, 0.08)' : 'rgba(255,255,255,0.03)'
                    }} />
                    <AlertTriangle size={22} color={totalDues > 0 ? 'var(--accent-red)' : 'var(--accent-green)'} style={{ marginBottom: '0.75rem' }} />
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>Dues Remaining</p>
                    <p style={{ fontSize: '2rem', fontWeight: '800', color: totalDues > 0 ? 'var(--accent-red)' : 'var(--accent-green)', marginTop: '0.25rem' }}>
                        <span style={{ fontSize: '1rem', color: 'var(--text-dim)' }}>₹</span> {totalDues.toLocaleString('en-IN')}
                    </p>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-dim)' }}>Payment Progress</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--primary)' }}>
                        {totalFees > 0 ? Math.round((totalPaid / totalFees) * 100) : 0}%
                    </span>
                </div>
                <div style={{
                    height: '10px', borderRadius: '10px',
                    background: 'rgba(255,255,255,0.05)', overflow: 'hidden'
                }}>
                    <div style={{
                        height: '100%', borderRadius: '10px',
                        width: `${totalFees > 0 ? (totalPaid / totalFees) * 100 : 0}%`,
                        background: 'linear-gradient(90deg, var(--primary), var(--accent-green))',
                        transition: 'width 1s ease'
                    }} />
                </div>
                {overdueCount > 0 && (
                    <p style={{ color: 'var(--accent-red)', fontSize: '0.8rem', fontWeight: '600', marginTop: '0.75rem' }}>
                        ⚠ {overdueCount} overdue payment{overdueCount > 1 ? 's' : ''} require immediate attention
                    </p>
                )}
            </div>

            {/* Fee Breakdown Table */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.25rem' }}>Fee Breakdown</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {/* Header Row */}
                    <div style={{
                        display: 'grid', gridTemplateColumns: '1fr 1fr 100px 100px',
                        padding: '0.75rem 1rem', borderRadius: '10px',
                        background: 'rgba(255,255,255,0.03)',
                        fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-dim)',
                        textTransform: 'uppercase', letterSpacing: '1px'
                    }}>
                        <span>Month</span>
                        <span>Payment Date</span>
                        <span style={{ textAlign: 'right' }}>Paid</span>
                        <span style={{ textAlign: 'center' }}>Status</span>
                    </div>

                    {/* Fee Rows */}
                    {fees.map((fee) => {
                        const st = getStatusStyle(fee.remainingFees);
                        return (
                            <div key={fee._id} style={{
                                display: 'grid', gridTemplateColumns: '1fr 1fr 100px 100px',
                                padding: '0.875rem 1rem', borderRadius: '12px',
                                border: `1px solid ${fee.remainingFees > 0 ? 'rgba(239,68,68,0.2)' : 'var(--glass-border)'}`,
                                background: fee.remainingFees > 0 ? 'rgba(239,68,68,0.03)' : 'rgba(255,255,255,0.01)',
                                alignItems: 'center',
                                transition: 'all 0.3s ease'
                            }}>
                                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{fee.month}</span>
                                <span style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>{fee.paymentDate ? new Date(fee.paymentDate).toLocaleDateString() : 'N/A'}</span>
                                <span style={{ textAlign: 'right', fontWeight: '700', fontSize: '0.95rem' }}>₹{fee.paidFees?.toLocaleString('en-IN') || 0}</span>
                                <div style={{ display: 'flex', justifyContent: 'center' }}>
                                    <span style={{
                                        display: 'flex', alignItems: 'center', gap: '4px',
                                        padding: '4px 10px', borderRadius: '8px',
                                        background: st.bg,
                                        color: st.color,
                                        fontSize: '0.75rem', fontWeight: '700'
                                    }}>
                                        {st.icon} {st.text}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    );
};

export default StudentFees;
