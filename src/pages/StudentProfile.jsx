import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Hash, BookOpen, Trophy, GraduationCap, CreditCard, ChevronLeft, Loader2 } from 'lucide-react';

const SUBJECT_MAP = {
    maths: 'Mathematics',
    science: 'Science',
    english: 'English',
    hindi: 'Hindi',
    punjabi_sanskrit: 'P/S',
    sst: 'SST'
};

const StudentProfile = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { rollNo } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // Determine target roll number
                const targetRoll = rollNo || user?.rollNo;
                if (!targetRoll) {
                    setError('No Roll Number provided.');
                    setLoading(false);
                    return;
                }

                // If HM is viewing, they use admin search. Student uses dashboard.
                const endpoint = rollNo 
                    ? `http://localhost:5000/api/admin/search-student/${targetRoll}` 
                    : `http://localhost:5000/api/student/dashboard/${targetRoll}`;

                const res = await axios.get(endpoint);
                setData(res.data);
                setError('');
            } catch (err) {
                console.error('Error fetching profile:', err);
                setError('Student record not found or server error.');
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [user?.rollNo, rollNo]);

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
            <Loader2 className="animate-spin" size={48} color="var(--primary)" />
        </div>
    );

    if (error || !data) return (
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem' }}>Data Error</h2>
            <p style={{ color: 'var(--text-dim)', marginBottom: '2rem' }}>{error || 'Unable to load profile.'}</p>
            <button onClick={() => navigate(-1)} className="btn-glass" style={{ margin: '0 auto' }}>Go Back</button>
        </div>
    );

    const student = data.student;
    const results = data.results || [];
    const attendance = data.attendance || {};
    const fees = data.fees || [];

    return (
        <div className="animate-fade" style={{ paddingBottom: '4rem' }}>
            <button 
                onClick={() => navigate(-1)} 
                style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: '700' }}
            >
                <ChevronLeft size={20} /> Back to Dashboard
            </button>

            {/* Profile Header */}
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', border: '4px solid var(--primary)', padding: '4px' }}>
                    <img
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${student.name}`}
                        alt="avatar"
                        style={{ width: '100%', height: '100%', borderRadius: '50%' }}
                    />
                </div>
                <div style={{ flex: 1 }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '900', lineHeight: 1.1 }}>{student.name}</h2>
                    <p style={{ color: 'var(--text-dim)', fontWeight: '600' }}>{student.gmail || 'No email provided'}</p>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.4rem 1rem', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Hash size={16} color="var(--primary)" /> <span style={{ fontWeight: '800' }}>{student.rollNo}</span>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.4rem 1rem', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <GraduationCap size={16} color="var(--secondary)" /> <span style={{ fontWeight: '800' }}>Student Profile</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Result History */}
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Trophy size={24} color="#fbbf24" /> Academic Achievements
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {results.length > 0 ? results.map((res, i) => (
                        <div key={i} className="glass-card" style={{ background: 'rgba(255,255,255,0.02)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}>
                                <span style={{ fontWeight: '800', fontSize: '1.2rem' }}>{res.examType}</span>
                                <span style={{ fontWeight: '900', fontSize: '1.2rem', color: 'var(--primary)' }}>{res.percentage.toFixed(1)}%</span>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                                {Object.keys(SUBJECT_MAP).map(key => (
                                    <div key={key} style={{ textAlign: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                                        <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{SUBJECT_MAP[key]}</p>
                                        <p style={{ fontSize: '1.25rem', fontWeight: '800' }}>{res.marks[key] || 0}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )) : <p style={{ color: 'var(--text-dim)', textAlign: 'center' }}>No results recorded yet.</p>}
                </div>
            </div>

            {/* Financial History */}
            <div className="glass-card">
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <CreditCard size={24} color="var(--primary)" /> Fees & Ledger
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {fees.length > 0 ? fees.map((fee, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '1.25rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', alignItems: 'center' }}>
                            <div>
                                <p style={{ fontWeight: '800' }}>{fee.month}</p>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Payment Date: {fee.paymentDate ? new Date(fee.paymentDate).toLocaleDateString() : 'N/A'}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontWeight: '900', color: fee.remainingFees === 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                                    {fee.remainingFees === 0 ? 'FULLY PAID' : `PENDING ₹${fee.remainingFees}`}
                                </p>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Paid: ₹{fee.paidFees} / Total: ₹{fee.totalFees}</p>
                            </div>
                        </div>
                    )) : <p style={{ color: 'var(--text-dim)', textAlign: 'center' }}>No fee records found.</p>}
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
