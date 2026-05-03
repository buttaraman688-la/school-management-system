import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { BarChart3, Users, Target, TrendingUp, Save, CheckCircle, ChevronDown } from 'lucide-react';

const TeacherAnalytics = () => {
    const { user } = useAuth();
    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [focus, setFocus] = useState(0);
    const [progress, setProgress] = useState(0);
    const [saved, setSaved] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/teacher/analytics');
                setStudents(res.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching analytics:', err);
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    const selectStudent = (student) => {
        setSelectedStudent(student);
        setFocus(student.focusPercentage);
        setProgress(student.progressPercentage);
        setSaved(false);
    };

    const handleSave = async () => {
        if (!selectedStudent) return;
        try {
            await axios.put(`http://localhost:5000/api/teacher/analytics/${selectedStudent._id}`, {
                focusPercentage: focus,
                progressPercentage: progress
            });
            setSaved(true);
            // Update local state
            setStudents(prev => prev.map(s =>
                s._id === selectedStudent._id
                    ? { ...s, focusPercentage: focus, progressPercentage: progress }
                    : s
            ));
            setTimeout(() => setSaved(false), 3000);
        } catch (err) {
            console.error('Error saving analytics:', err);
        }
    };

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
            <div className="animate-fade" style={{ color: 'var(--text-dim)' }}>Loading analytics...</div>
        </div>
    );

    // Circular progress ring component
    const ProgressRing = ({ value, color, label, size = 120 }) => {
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
                        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                    />
                </svg>
                <div style={{ marginTop: '-75px', position: 'relative', zIndex: 1 }}>
                    <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'white' }}>{value}%</span>
                </div>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginTop: '30px', fontWeight: '600' }}>{label}</p>
            </div>
        );
    };

    return (
        <div className="animate-fade">

            {/* Header */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', fontWeight: '800' }}>
                    Student <span style={{ color: 'var(--primary)' }}>Analytics</span>
                </h2>
                <p style={{ color: 'var(--text-dim)', marginTop: '0.25rem' }}>
                    Manage performance metrics for your students
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem', alignItems: 'start' }}>

                {/* Student List Panel */}
                <div className="glass-card" style={{ padding: '1.25rem' }}>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
                        <Users size={14} style={{ marginRight: '6px', verticalAlign: '-2px' }} />
                        Students
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {students.map(s => (
                            <button
                                key={s._id}
                                onClick={() => selectStudent(s)}
                                style={{
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                    padding: '0.875rem 1rem',
                                    borderRadius: '12px',
                                    border: selectedStudent?._id === s._id ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                                    background: selectedStudent?._id === s._id ? 'rgba(6, 182, 212, 0.1)' : 'rgba(255,255,255,0.02)',
                                    color: 'var(--text-main)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    textAlign: 'left',
                                    width: '100%'
                                }}
                            >
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{s.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                                        Roll: {s.rollNumber} · {s.class}
                                    </div>
                                </div>
                                <div style={{
                                    fontSize: '0.7rem', fontWeight: '700', color: 'var(--primary)',
                                    background: 'rgba(6,182,212,0.1)', padding: '4px 8px', borderRadius: '8px'
                                }}>
                                    #{s.rank}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Analytics Detail Panel */}
                {selectedStudent ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        {/* Overview Cards */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                            <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                                <Target size={20} color="var(--primary)" style={{ marginBottom: '6px' }} />
                                <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>#{selectedStudent.rank}</p>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '600' }}>RANK</p>
                            </div>
                            <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                                <Users size={20} color="var(--accent-green)" style={{ marginBottom: '6px' }} />
                                <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--accent-green)' }}>{selectedStudent.totalPresent}</p>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '600' }}>PRESENT</p>
                            </div>
                            <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                                <BarChart3 size={20} color="var(--accent-red)" style={{ marginBottom: '6px' }} />
                                <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--accent-red)' }}>{selectedStudent.totalAbsent}</p>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '600' }}>ABSENT</p>
                            </div>
                            <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                                <TrendingUp size={20} color="#a78bfa" style={{ marginBottom: '6px' }} />
                                <p style={{ fontSize: '1.5rem', fontWeight: '800', color: '#a78bfa' }}>{selectedStudent.totalDays}</p>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '600' }}>TOTAL DAYS</p>
                            </div>
                        </div>

                        {/* Visual Progress Rings */}
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '2rem' }}>
                                Performance for <span style={{ color: 'var(--primary)' }}>{selectedStudent.name}</span>
                            </h4>
                            <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '2rem' }}>
                                <ProgressRing value={focus} color="var(--primary)" label="Focus" />
                                <ProgressRing value={progress} color="var(--accent-green)" label="Progress" />
                            </div>
                        </div>

                        {/* Sliders */}
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.5rem' }}>Update Metrics</h4>

                            {/* Focus Slider */}
                            <div style={{ marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                    <label style={{ fontWeight: '600', color: 'var(--text-dim)', fontSize: '0.85rem' }}>Focus Percentage</label>
                                    <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1.1rem' }}>{focus}%</span>
                                </div>
                                <input
                                    type="range" min="0" max="100" value={focus}
                                    onChange={(e) => { setFocus(Number(e.target.value)); setSaved(false); }}
                                    style={{
                                        width: '100%', height: '8px', borderRadius: '8px',
                                        appearance: 'none', background: `linear-gradient(to right, var(--primary) ${focus}%, rgba(255,255,255,0.1) ${focus}%)`,
                                        cursor: 'pointer'
                                    }}
                                />
                            </div>

                            {/* Progress Slider */}
                            <div style={{ marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                    <label style={{ fontWeight: '600', color: 'var(--text-dim)', fontSize: '0.85rem' }}>Progress Percentage</label>
                                    <span style={{ fontWeight: '800', color: 'var(--accent-green)', fontSize: '1.1rem' }}>{progress}%</span>
                                </div>
                                <input
                                    type="range" min="0" max="100" value={progress}
                                    onChange={(e) => { setProgress(Number(e.target.value)); setSaved(false); }}
                                    style={{
                                        width: '100%', height: '8px', borderRadius: '8px',
                                        appearance: 'none', background: `linear-gradient(to right, var(--accent-green) ${progress}%, rgba(255,255,255,0.1) ${progress}%)`,
                                        cursor: 'pointer'
                                    }}
                                />
                            </div>

                            {/* Save Button */}
                            <button
                                onClick={handleSave}
                                style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
                                    width: '100%', padding: '1rem',
                                    background: saved ? 'var(--accent-green)' : 'var(--primary)',
                                    color: 'white', border: 'none', borderRadius: '12px',
                                    fontWeight: '700', fontSize: '1rem', cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                {saved ? <><CheckCircle size={20} /> Saved Successfully!</> : <><Save size={20} /> Save Analytics</>}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="glass-card" style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        padding: '4rem', textAlign: 'center', minHeight: '400px'
                    }}>
                        <BarChart3 size={48} color="var(--text-dim)" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                        <p style={{ color: 'var(--text-dim)', fontWeight: '600' }}>Select a student from the left panel</p>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginTop: '0.5rem' }}>to view and update their analytics</p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default TeacherAnalytics;
