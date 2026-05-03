import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    Users, 
    X, 
    CheckCircle2, 
    XCircle, 
    User, 
    Phone, 
    Mail, 
    ShieldCheck,
    ChevronLeft,
    Clock,
    Search
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ClassManagement = () => {
    const navigate = useNavigate();
    const [students, setStudents] = useState([]);
    const [attendance, setAttendance] = useState({});
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchData = async () => {
        try {
            const stuRes = await axios.get('http://localhost:5000/api/teacher/students');
            const today = new Date().toISOString().split('T')[0];
            
            // Filter for 9th B or just take everyone for demo
            setStudents(stuRes.data);

            // Fetch current attendance to reflect in grid
            const attRes = await axios.get('http://localhost:5000/api/teacher/analytics');
            const currentAtt = {};
            attRes.data.forEach(s => {
                // In a real app, we'd fetch specific status for 'today'
                // For this UI demo, let's assume if they have some records, we mark them P or A
                currentAtt[s._id] = s.totalPresent > s.totalAbsent ? 'Present' : 'Absent';
            });
            setAttendance(currentAtt);
        } catch (err) {
            console.error("Error fetching class data", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const updateAttendance = async (studentId, status) => {
        try {
            const today = new Date().toISOString().split('T')[0];
            await axios.post('http://localhost:5000/api/teacher/attendance', {
                date: today,
                students: [{ studentId, status }]
            });
            setAttendance(prev => ({ ...prev, [studentId]: status }));
            // If panel student is the one updated, update local state
            if (selectedStudent?._id === studentId) {
                setSelectedStudent(prev => ({ ...prev, status }));
            }
        } catch (err) {
            console.error("Error updating attendance", err);
        }
    };

    const handleStudentClick = (student) => {
        setSelectedStudent({ ...student, status: attendance[student._id] || 'Pending' });
        setIsPanelOpen(true);
    };

    return (
        <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
            {/* Header */}
            <header style={{ 
                padding: '2rem', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                borderBottom: '1px solid var(--glass-border)',
                background: 'rgba(2, 6, 23, 0.5)',
                backdropFilter: 'blur(10px)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <button onClick={() => navigate('/teacher')} style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', padding: '0.5rem', borderRadius: '12px', color: 'white', cursor: 'pointer' }}>
                        <ChevronLeft size={20} />
                    </button>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: '900' }}>ROLL CALL <span style={{ color: 'var(--primary)' }}>GRID</span></h1>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', fontWeight: '600' }}>Class: 9th B · Dynamic Attendance Terminal</p>
                    </div>
                </div>
                
                <div style={{ position: 'relative', width: '300px' }}>
                    <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                    <input 
                        type="text" 
                        placeholder="Search student..." 
                        className="glass-input" 
                        style={{ paddingLeft: '3rem' }}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </header>

            {/* Main Grid View */}
            <main style={{ padding: '3rem', maxWidth: '1400px', margin: '0 auto' }}>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', 
                    gap: '1.5rem' 
                }}>
                    {students.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.rollNumber.includes(searchQuery)).map((student, index) => {
                        const status = attendance[student._id];
                        const borderColor = status === 'Present' ? 'var(--accent-green)' : status === 'Absent' ? 'var(--accent-red)' : 'var(--glass-border)';
                        const glowColor = status === 'Present' ? 'rgba(34, 197, 94, 0.2)' : status === 'Absent' ? 'rgba(239, 44, 44, 0.2)' : 'transparent';

                        return (
                            <div 
                                key={student._id}
                                onClick={() => handleStudentClick(student)}
                                className="glass-card animate-slide-up"
                                style={{
                                    padding: '1.5rem',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    border: `2px solid ${borderColor}`,
                                    boxShadow: `0 0 15px ${glowColor}`,
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    animationDelay: `${index * 0.05}s`,
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                <div style={{ fontSize: '2rem', fontWeight: '900', color: 'white', marginBottom: '0.5rem' }}>
                                    {student.rollNumber}
                                </div>
                                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: status ? 'white' : 'var(--text-dim)', textTransform: 'uppercase' }}>
                                    {status || 'Pending'}
                                </div>
                                
                                {status === 'Present' && <CheckCircle2 size={16} color="var(--accent-green)" style={{ position: 'absolute', top: '10px', right: '10px' }} />}
                                {status === 'Absent' && <XCircle size={16} color="var(--accent-red)" style={{ position: 'absolute', top: '10px', right: '10px' }} />}
                            </div>
                        );
                    })}
                </div>
            </main>

            {/* Side Profile Panel */}
            <div style={{
                position: 'fixed',
                top: 0,
                right: isPanelOpen ? 0 : '-420px',
                width: '400px',
                height: '100%',
                background: 'rgba(2, 6, 23, 0.85)',
                backdropFilter: 'blur(30px)',
                borderLeft: '1px solid var(--glass-border)',
                zIndex: 1000,
                transition: 'right 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column'
            }}>
                {selectedStudent && (
                    <>
                        <button 
                            onClick={() => setIsPanelOpen(false)}
                            style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'var(--glass-bg)', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer' }}
                        >
                            <X size={20} />
                        </button>

                        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                            <div style={{ 
                                width: '120px', 
                                height: '120px', 
                                borderRadius: '30%', 
                                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                                margin: '0 auto 1.5rem auto',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '4px solid var(--glass-border)'
                            }}>
                                <User size={60} color="white" />
                            </div>
                            <h2 style={{ fontSize: '1.75rem', fontWeight: '900', color: 'white', marginBottom: '0.5rem' }}>{selectedStudent.name}</h2>
                            <span style={{ 
                                display: 'inline-block',
                                padding: '0.25rem 1rem', 
                                background: 'var(--primary)', 
                                color: 'white', 
                                borderRadius: '100px', 
                                fontSize: '0.75rem', 
                                fontWeight: '800' 
                            }}>
                                ROLL NO: {selectedStudent.rollNumber}
                            </span>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: 'auto' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <ShieldCheck color="var(--primary)" size={18} />
                                <div>
                                    <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Class Branch</p>
                                    <p style={{ fontWeight: '700' }}>9th - Section B</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <Phone color="var(--primary)" size={18} />
                                <div>
                                    <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Contact Number</p>
                                    <p style={{ fontWeight: '700' }}>+91 98765 43210</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <Mail color="var(--primary)" size={18} />
                                <div>
                                    <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Guardian Email</p>
                                    <p style={{ fontWeight: '700' }}>parent@example.com</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <Clock color="var(--primary)" size={18} />
                                <div>
                                    <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Current Status</p>
                                    <p style={{ fontWeight: '700', color: selectedStudent.status === 'Present' ? 'var(--accent-green)' : 'var(--accent-red)' }}>{selectedStudent.status}</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
                            <button 
                                onClick={() => updateAttendance(selectedStudent._id, 'Present')}
                                className="btn-glass" 
                                style={{ background: 'var(--accent-green)', padding: '1rem' }}
                            >
                                <CheckCircle2 size={18} /> Mark Present
                            </button>
                            <button 
                                onClick={() => updateAttendance(selectedStudent._id, 'Absent')}
                                className="btn-glass" 
                                style={{ background: 'var(--accent-red)', padding: '1rem' }}
                            >
                                <XCircle size={18} /> Mark Absent
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Overlay when panel is open */}
            {isPanelOpen && (
                <div 
                    onClick={() => setIsPanelOpen(false)}
                    style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)', zIndex: 999 }}
                ></div>
            )}
        </div>
    );
};

export default ClassManagement;
