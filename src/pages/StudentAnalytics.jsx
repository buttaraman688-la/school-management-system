import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Target, TrendingUp, BarChart3, Users, Award } from 'lucide-react';

const StudentAnalytics = () => {
    const { user } = useAuth();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/student/profile/${user.id}`);
                setData(res.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching analytics:', err);
                setLoading(false);
            }
        };
        fetchData();
    }, [user.id]);

    if (loading || !data) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
            <div className="animate-fade" style={{ color: 'var(--text-dim)' }}>Loading your analytics...</div>
        </div>
    );

    const student = data.student || {};
    const focusVal = student.focusPercentage || 0;
    const progressVal = student.progressPercentage || 0;
    const attendancePerc = parseFloat(data.attendance?.percentage || 0);
    const totalPresent = data.attendance?.present || 0;
    const totalAbsent = data.attendance?.absent || 0;

    const ProgressRing = ({ value, color, label, size = 160 }) => {
        const radius = 42;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (value / 100) * circumference;
        return (
            <div style={{ textAlign: 'center' }}>
                <svg width={size} height={size} viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r={radius} fill="transparent"
                        stroke="rgba(255,255,255,0.05)" strokeWidth="7" />
                    <circle cx="50" cy="50" r={radius} fill="transparent"
                        stroke={color} strokeWidth="7"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                        style={{ transition: 'stroke-dashoffset 1s ease' }}
                    />
                </svg>
                <div style={{ marginTop: '-90px', position: 'relative', zIndex: 1 }}>
                    <span style={{ fontSize: '2rem', fontWeight: '800', color: 'white' }}>{value}%</span>
                </div>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginTop: '40px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</p>
            </div>
        );
    };

    return (
        <div className="animate-fade">
            {/* Header */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', fontWeight: '800' }}>
                    My <span style={{ color: 'var(--primary)' }}>Analytics</span>
                </h2>
                <p style={{ color: 'var(--text-dim)', marginTop: '0.25rem' }}>
                    Your performance metrics as assessed by your teacher
                </p>
            </div>

            {/* Stat Overview Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                    <Target size={22} color="var(--primary)" style={{ marginBottom: '8px' }} />
                    <p style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary)' }}>{focusVal}%</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase' }}>Focus</p>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                    <TrendingUp size={22} color="var(--accent-green)" style={{ marginBottom: '8px' }} />
                    <p style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--accent-green)' }}>{progressVal}%</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase' }}>Progress</p>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                    <Users size={22} color="#a78bfa" style={{ marginBottom: '8px' }} />
                    <p style={{ fontSize: '2rem', fontWeight: '800', color: '#a78bfa' }}>{totalPresent}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase' }}>Present Days</p>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                    <Award size={22} color="#fbbf24" style={{ marginBottom: '8px' }} />
                    <p style={{ fontSize: '2rem', fontWeight: '800', color: '#fbbf24' }}>{attendancePerc}%</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase' }}>Attendance</p>
                </div>
            </div>

            {/* Visual Rings */}
            <div className="glass-card" style={{ padding: '2.5rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '2.5rem', textAlign: 'center' }}>
                    Performance Overview
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem' }}>
                    <ProgressRing value={focusVal} color="var(--primary)" label="Focus" />
                    <ProgressRing value={progressVal} color="var(--accent-green)" label="Progress" />
                    <ProgressRing value={Math.round(attendancePerc)} color="#a78bfa" label="Attendance" />
                </div>
            </div>

            {/* Summary Card */}
            <div className="glass-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{
                        width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden',
                        border: '2px solid var(--primary)', padding: '2px'
                    }}>
                        <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                            alt="avatar"
                            style={{ width: '100%', height: '100%', borderRadius: '50%' }}
                        />
                    </div>
                    <div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{user.name}</h4>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>
                            {totalPresent} present out of {totalPresent + totalAbsent} total working days
                        </p>
                    </div>
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: '1rem' }}>
                        <div className="glass-card" style={{ padding: '0.5rem 1rem', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.65rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Focus</p>
                            <p style={{ fontWeight: '800', color: 'var(--primary)' }}>{focusVal}%</p>
                        </div>
                        <div className="glass-card" style={{ padding: '0.5rem 1rem', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.65rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Progress</p>
                            <p style={{ fontWeight: '800', color: 'var(--accent-green)' }}>{progressVal}%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentAnalytics;
