import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { supabase } from '../supabaseClient';
import { 
    ClipboardCheck, 
    BookOpen, 
    BarChart3, 
    Bell, 
    User, 
    LogOut, 
    X, 
    ChevronRight,
    LayoutGrid,
    Search,
    Loader2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const FeatureCard = ({ title, description, icon: Icon, buttonText, onClick, color }) => (
    <div className="glass-card animate-slide-up" style={{ 
        flex: 1, 
        minWidth: '280px', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'space-between',
        borderBottom: `4px solid ${color}`
    }}>
        <div>
            <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '16px', 
                background: `${color}20`, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '1.5rem',
                color: color
            }}>
                <Icon size={32} />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem', color: 'white' }}>{title}</h3>
            <p style={{ color: 'var(--text-dim)', lineHeight: '1.6', marginBottom: '2rem' }}>{description}</p>
        </div>
        <button className="btn-glass" onClick={onClick} style={{ background: `linear-gradient(135deg, ${color}, #00000000)` }}>
            {buttonText} <ChevronRight size={18} />
        </button>
    </div>
);

const Modal = ({ title, children, onClose, maxWidth = '600px' }) => (
    <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
    }} className="animate-fade-in">
        <div className="glass-card" style={{ width: '100%', maxWidth, position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
            <button onClick={onClose} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}>
                <X size={24} />
            </button>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '2.5rem', background: 'linear-gradient(to right, white, var(--text-dim))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{title}</h2>
            {children}
        </div>
    </div>
);

const TeacherDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeModal, setActiveModal] = useState(null);
    const [students, setStudents] = useState([]);
    const [analytics, setAnalytics] = useState([]);
    const [attendance, setAttendance] = useState({});
    const [marks, setMarks] = useState({ rollNo: '', examType: 'UT1', subjects: {} });
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            // Fetch students from Supabase
            const { data: stuData, error: stuError } = await supabase
                .from('students')
                .select('*');
            
            if (stuError) throw stuError;
            setStudents(stuData || []);

            // For now, keep analytics from mock backend or handle separately
            const anRes = await axios.get('http://localhost:5000/api/teacher/analytics');
            setAnalytics(anRes.data);
        } catch (err) {
            console.error("Fetch error", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const markAttendance = async () => {
        try {
            const date = new Date().toISOString().split('T')[0];
            const payload = Object.keys(attendance).map(roll => ({ 
                rollNo: roll, 
                status: attendance[roll],
                date: date
            }));
            
            // Insert into Supabase 'attendance' table
            const { error } = await supabase
                .from('attendance')
                .insert(payload);

            if (error) throw error;

            alert('Attendance marked successfully in Supabase!');
            setActiveModal(null);
            fetchData();
        } catch (err) {
            console.error('Attendance error:', err);
            alert('Error marking attendance: ' + err.message);
        }
    };

    const handleMarksSubmit = async () => {
        if (!marks.rollNo) return alert('Select a student first');
        try {
            const finalScores = {};
            Object.keys(marks.subjects).forEach(k => finalScores[k] = parseInt(marks.subjects[k]) || 0);

            await axios.post('http://localhost:5000/api/teacher/results', {
                rollNo: marks.rollNo,
                examType: marks.examType,
                marks: finalScores
            });
            alert('Results recorded successfully!');
            fetchData();
            setActiveModal(null);
            setMarks({ rollNo: '', examType: 'UT1', subjects: {} });
        } catch (err) {
            alert('Error saving results');
        }
    };

    const filteredStudents = students.filter(s => 
        (s.rollNo && s.rollNo.includes(searchQuery)) || 
        (s.name && s.name.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="teacher-panel" style={{ minHeight: '100vh', padding: '0 2rem 4rem 2rem' }}>
            <header style={{ 
                position: 'sticky', top: 0, zIndex: 100, padding: '1.5rem 0',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: 'rgba(2, 6, 23, 0.7)', backdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--glass-border)', margin: '0 -2rem 4rem -2rem', paddingLeft: '2rem', paddingRight: '2rem'
            }}>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '900', letterSpacing: '-1px' }}>
                        TEACHER <span style={{ color: 'var(--primary)' }}>PORTAL</span>
                    </h1>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '600' }}>Logged in as {user?.name}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ position: 'relative', cursor: 'pointer' }}><Bell size={24} color="var(--text-dim)" /></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 1rem', background: 'var(--glass-bg)', borderRadius: '100px', border: '1px solid var(--glass-border)' }}>
                        <User size={20} color="white" />
                        <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>Faculty Dashboard</span>
                    </div>
                    <button onClick={logout} style={{ background: 'none', border: 'none', color: 'var(--accent-red)', cursor: 'pointer' }}><LogOut size={20} /></button>
                </div>
            </header>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
                <FeatureCard 
                    title="Attendance"
                    description="Standard list view to mark present, absent, or late for each student."
                    icon={ClipboardCheck}
                    buttonText="Mark Today"
                    color="var(--accent-green)"
                    onClick={() => setActiveModal('attendance')}
                />
                <FeatureCard 
                    title="Record Marks"
                    description="Upload UT and Half-Yearly marks and sync them to student portals."
                    icon={BookOpen}
                    buttonText="Record Data"
                    color="var(--primary)"
                    onClick={() => setActiveModal('results')}
                />
                <FeatureCard 
                    title="Class Analytics"
                    description="Monitor performance trends and overall ranking across the entire class."
                    icon={BarChart3}
                    buttonText="Leaderboard"
                    color="var(--accent)"
                    onClick={() => setActiveModal('analytics')}
                />
            </div>

            {/* Attendance Modal */}
            {activeModal === 'attendance' && (
                <Modal title="Take Attendance" onClose={() => setActiveModal(null)}>
                    <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                        <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input type="text" className="glass-input" placeholder="Find student..." style={{ paddingLeft: '3rem' }} onChange={(e) => setSearchQuery(e.target.value)} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '400px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                        {filteredStudents.map(s => (
                            <div key={s.rollNo} className="glass-card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
                                <div><h4 style={{ fontWeight: '800' }}>{s.name}</h4><p style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>ROLL: {s.rollNo}</p></div>
                                <div style={{ display: 'flex', gap: '0.4rem' }}>
                                    {['Present', 'Late', 'Absent'].map(status => (
                                        <button 
                                            key={status} 
                                            onClick={() => setAttendance({...attendance, [s.rollNo]: status})} 
                                            className="btn-glass" 
                                            style={{ 
                                                padding: '0.5rem 0.8rem', 
                                                fontSize: '0.75rem', 
                                                background: attendance[s.rollNo] === status ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                                                border: attendance[s.rollNo] === status ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)'
                                            }}
                                        >
                                            {status}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={markAttendance} className="btn-glass" style={{ width: '100%', marginTop: '2rem' }}>Save Attendance</button>
                </Modal>
            )}

            {/* Results Modal */}
            {activeModal === 'results' && (
                <Modal title="Report Marks" onClose={() => setActiveModal(null)} maxWidth="500px">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <select 
                            className="glass-input" 
                            value={marks.rollNo}
                            onChange={(e) => setMarks({...marks, rollNo: e.target.value})}
                        >
                            <option value="">-- Select Student --</option>
                            {students.map(s => <option key={s.rollNo} value={s.rollNo}>{s.name} ({s.rollNo})</option>)}
                        </select>
                        <select 
                            className="glass-input" 
                            value={marks.examType}
                            onChange={(e) => setMarks({...marks, examType: e.target.value})}
                        >
                            <option value="UT1">UT1</option>
                            <option value="UT2">UT2</option>
                            <option value="Half-Yearly">Half-Yearly</option>
                            <option value="UT3">UT3</option>
                            <option value="Final">Final</option>
                        </select>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {['science', 'maths', 'sst', 'english', 'hindi', 'punjabi_sanskrit'].map(sub => (
                                <div key={sub}>
                                    <label style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginBottom: '0.3rem', display: 'block', textTransform: 'uppercase' }}>{sub.replace('_', '/')}</label>
                                    <input 
                                        type="number" 
                                        className="glass-input" 
                                        placeholder="Marks" 
                                        value={marks.subjects[sub] || ''}
                                        onChange={(e) => setMarks({...marks, subjects: {...marks.subjects, [sub]: e.target.value}})} 
                                    />
                                </div>
                            ))}
                        </div>
                        <button onClick={handleMarksSubmit} className="btn-glass" style={{ width: '100%', height: '56px' }}>Sync Results</button>
                    </div>
                </Modal>
            )}

            {/* Analytics Modal */}
            {activeModal === 'analytics' && (
                <Modal title="Performance Rankings" onClose={() => setActiveModal(null)} maxWidth="900px">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {analytics.map(s => (
                            <div key={s.rollNo} className="glass-card" style={{ display: 'grid', gridTemplateColumns: '50px 1fr 100px 100px 150px', padding: '1rem', alignItems: 'center' }}>
                                <span style={{ fontSize: '1.5rem', fontWeight: '900', color: s.rank <= 3 ? 'var(--primary)' : 'white' }}>#{s.rank}</span>
                                <div><h5 style={{ fontWeight: '800' }}>{s.name}</h5><p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Roll: {s.rollNo}</p></div>
                                <span style={{ color: 'var(--accent-green)', fontWeight: '800' }}>{s.focusPercentage}% Focus</span>
                                <span style={{ color: 'var(--primary)', fontWeight: '800' }}>{s.attendancePercentage}% Attendance</span>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: '800', color: s.progressPercentage >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                                        {s.progressPercentage >= 0 ? '+' : ''}{s.progressPercentage}% Progress
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default TeacherDashboard;
