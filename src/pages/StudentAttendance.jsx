import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const StudentAttendance = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    // Target Month: March 2026 (matching reference image)
    const year = 2026;
    const month = 2; // 0-indexed, so 2 is March

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/student/profile/${user.id}`);
                setData(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching attendance:", err);
                setLoading(false);
            }
        };
        fetchAttendance();
    }, [user.id]);

    if (loading || !data) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
            <div className="animate-fade" style={{ color: 'var(--text-dim)' }}>Loading records...</div>
        </div>
    );

    // Filter attendance for March 2026 (UTC-based to avoid timezone slips)
    const combinedRecords = (data.attendance?.records || []).filter(record => {
        const d = new Date(record.date);
        return d.getUTCFullYear() === year && d.getUTCMonth() === month;
    });

    const presentDays = combinedRecords.filter(r => r.status === 'Present').length;
    const absentDays = combinedRecords.filter(r => r.status === 'Absent').length;

    // Calendar generation logic
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 (Sun) to 6 (Sat)
    
    // Adjust days array
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);

    const weekDays = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

    const getDayStatus = (day) => {
        if (!day) return 'empty';
        const record = combinedRecords.find(r => new Date(r.date).getUTCDate() === day);
        if (!record) return 'idle';
        return record.status === 'Present' ? 'present' : 'absent';
    };

    return (
        <div className="animate-fade" style={{ maxWidth: '600px', margin: '0 auto' }}>
            
            <header style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                <button onClick={() => navigate(-1)} className="btn-back">
                    <ChevronLeft size={24} />
                </button>
                <div>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '800', lineHeight: 1 }}>Attendance Record</h2>
                    <p style={{ color: 'var(--primary)', fontWeight: '600', marginTop: '0.4rem' }}>March 2026</p>
                </div>
            </header>

            <div className="glass-card stats-card">
                <div className="stat-item">
                    <span className="stat-value" style={{ color: 'var(--primary)' }}>{presentDays}</span>
                    <span className="stat-label">Present Days</span>
                </div>
                <div style={{ width: '1px', background: 'var(--glass-border)' }}></div>
                <div className="stat-item">
                    <span className="stat-value" style={{ color: 'var(--accent-red)' }}>{absentDays}</span>
                    <span className="stat-label">Absent Days</span>
                </div>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
                <div className="calendar-grid" style={{ marginBottom: '1rem' }}>
                    {weekDays.map(d => (
                        <div key={d} className="calendar-header-day">{d}</div>
                    ))}
                </div>
                
                <div className="calendar-grid">
                    {days.map((day, idx) => {
                        const status = getDayStatus(day);
                        return (
                            <div 
                                key={idx} 
                                className={`calendar-day day-${status}`}
                            >
                                {day}
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    );
};

export default StudentAttendance;
