import React, { useState } from 'react';
import { 
    Search, 
    UserPlus, 
    ShieldPlus, 
    Bell, 
    User, 
    LogOut, 
    X, 
    ChevronRight,
    CreditCard,
    Trash2,
    Loader2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const FeatureCard = ({ title, description, icon: Icon, buttonText, onClick, color }) => (
    <div className="glass-card animate-slide-up" style={{ 
        flex: 1, 
        minWidth: '300px', 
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

const Modal = ({ title, children, onClose }) => (
    <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
    }} className="animate-fade-in">
        <div className="glass-card" style={{ width: '100%', maxWidth: '600px', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
            <button onClick={onClose} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}>
                <X size={24} />
            </button>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '2rem', background: 'linear-gradient(to right, white, var(--text-dim))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{title}</h2>
            {children}
        </div>
    </div>
);

const HMDashboard = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const [activeModal, setActiveModal] = useState(null); 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    // Forms
    const [searchQuery, setSearchQuery] = useState('');
    const [feeForm, setFeeForm] = useState({ rollNo: '', totalFees: '', paidFees: '', month: '' });
    const [studentForm, setStudentForm] = useState({ name: '', rollNo: '', gmail: '' });
    const [teacherForm, setTeacherForm] = useState({ name: '', email: '', password: '' });

    const handleSearch = (e) => {
        if (e.key === 'Enter' && searchQuery.trim() !== '') {
            navigate(`/hm/student/${searchQuery.trim()}`);
            setActiveModal(null);
        }
    };
    
    const submitFee = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.post('http://localhost:5000/api/admin/fees', feeForm);
            alert('Fee record updated successfully!');
            setActiveModal(null);
            setFeeForm({ rollNo: '', totalFees: '', paidFees: '', month: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update fee record.');
        } finally {
            setLoading(false);
        }
    };

    const handleAddStudent = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.post('http://localhost:5000/api/admin/students', studentForm);
            alert(`Student ${studentForm.name} added successfully!`);
            setActiveModal(null);
            setStudentForm({ name: '', rollNo: '', gmail: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add student.');
        } finally {
            setLoading(false);
        }
    };

    const handleAddTeacher = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.post('http://localhost:5000/api/admin/teachers', teacherForm);
            alert(`Teacher ${teacherForm.name} added successfully!`);
            setActiveModal(null);
            setTeacherForm({ name: '', email: '', password: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add teacher.');
        } finally {
            setLoading(false);
        }
    };

    const handleResetSystem = async () => {
        if (!window.confirm("FINAL WARNING: Are you absolutely sure you want to wipe all system data? Only your login will survive.")) return;
        setLoading(true);
        try {
            // Using a specialized endpoint or just notifying the user to run the internal script
            alert('To reset the system completely, please run the internal reset script or contact support. Manual wiping for security.');
            // Implementation of reset script calling is usually via a protected route
            // For now, we'll keep it as a DANGER UI placeholder unless requested otherwise
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', padding: '0 2rem 4rem 2rem' }}>
            <header style={{ 
                position: 'sticky', top: 0, zIndex: 100, padding: '1.5rem 0',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: 'rgba(2, 6, 23, 0.7)', backdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--glass-border)', margin: '0 -2rem 4rem -2rem', paddingLeft: '2rem', paddingRight: '2rem'
            }}>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '900', letterSpacing: '-1px' }}>
                        HM <span style={{ color: 'var(--primary)' }}>PANEL</span>
                    </h1>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '600' }}>{user?.name || 'Administrator'}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ position: 'relative', cursor: 'pointer' }}><Bell size={24} color="var(--text-dim)" /></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 1rem', background: 'var(--glass-bg)', borderRadius: '100px', border: '1px solid var(--glass-border)' }}>
                        <User size={20} color="white" />
                        <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>HM Portal</span>
                    </div>
                    <button onClick={logout} style={{ background: 'none', border: 'none', color: 'var(--accent-red)', cursor: 'pointer' }}><LogOut size={20} /></button>
                </div>
            </header>

            <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '1rem', background: 'linear-gradient(to bottom, #fff, #64748b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Control Center
                </h2>
                <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                    Centralized management for students, faculty, and finances.
                </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
                <FeatureCard 
                    title="Student Profile"
                    description="Find student records by roll number and check their real-time sync status."
                    icon={Search}
                    buttonText="Search Student"
                    color="var(--accent)"
                    onClick={() => setActiveModal('search')}
                />
                <FeatureCard 
                    title="Add Student"
                    description="Directly add a student with a unique roll number. Duplicates are strictly prevented."
                    icon={UserPlus}
                    buttonText="New Enrollment"
                    color="var(--primary)"
                    onClick={() => setActiveModal('addStudent')}
                />
                <FeatureCard 
                    title="Add Teacher"
                    description="Create faculty accounts with secure email/password authentication."
                    icon={ShieldPlus}
                    buttonText="New Faculty"
                    color="var(--secondary)"
                    onClick={() => setActiveModal('addTeacher')}
                />
                <FeatureCard 
                    title="Fees Ledger"
                    description="Record payments and track remaining balance instantly for any roll number."
                    icon={CreditCard}
                    buttonText="Update Fees"
                    color="#f59e0b"
                    onClick={() => setActiveModal('fees')}
                />
                <FeatureCard 
                    title="System Reset"
                    description="Permanently clear system data and return to a clean factory state."
                    icon={Trash2}
                    buttonText="Wipe Data"
                    color="var(--accent-red)"
                    onClick={() => setActiveModal('reset')}
                />
            </div>

            {/* Modals */}
            {activeModal === 'search' && (
                <Modal title="Search Student" onClose={() => setActiveModal(null)}>
                    <div style={{ position: 'relative' }}>
                        <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={20} />
                        <input 
                            type="text" 
                            className="glass-input" 
                            placeholder="Enter Roll Number and press Enter..." 
                            style={{ paddingLeft: '3.5rem' }}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value.replace(/\D/g,''))}
                            onKeyDown={handleSearch}
                            autoFocus
                        />
                    </div>
                </Modal>
            )}

            {activeModal === 'addStudent' && (
                <Modal title="Enroll Student" onClose={() => { setActiveModal(null); setError(''); }}>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleAddStudent}>
                        <input type="text" className="glass-input" placeholder="Full Name" value={studentForm.name} onChange={e => setStudentForm({...studentForm, name: e.target.value})} required />
                        <input type="text" className="glass-input" placeholder="Roll Number (Unique)" value={studentForm.rollNo} onChange={e => setStudentForm({...studentForm, rollNo: e.target.value.replace(/\D/g,'')})} required />
                        <input type="email" className="glass-input" placeholder="Optional Gmail" value={studentForm.gmail} onChange={e => setStudentForm({...studentForm, gmail: e.target.value})} />
                        {error && <p style={{ color: 'var(--accent-red)', fontSize: '0.85rem' }}>{error}</p>}
                        <button type="submit" className="btn-glass" disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" /> : 'Register Student'}
                        </button>
                    </form>
                </Modal>
            )}

            {activeModal === 'addTeacher' && (
                <Modal title="Add Faculty" onClose={() => { setActiveModal(null); setError(''); }}>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleAddTeacher}>
                        <input type="text" className="glass-input" placeholder="Full Name" value={teacherForm.name} onChange={e => setTeacherForm({...teacherForm, name: e.target.value})} required />
                        <input type="email" className="glass-input" placeholder="Email Address" value={teacherForm.email} onChange={e => setTeacherForm({...teacherForm, email: e.target.value})} required />
                        <input type="password" className="glass-input" placeholder="Password" value={teacherForm.password} onChange={e => setTeacherForm({...teacherForm, password: e.target.value})} required />
                        {error && <p style={{ color: 'var(--accent-red)', fontSize: '0.85rem' }}>{error}</p>}
                        <button type="submit" className="btn-glass" disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" /> : 'Create Account'}
                        </button>
                    </form>
                </Modal>
            )}

            {activeModal === 'fees' && (
                <Modal title="Fees Collection" onClose={() => { setActiveModal(null); setError(''); }}>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={submitFee}>
                        <input type="text" className="glass-input" placeholder="Student Roll Number" value={feeForm.rollNo} onChange={e => setFeeForm({...feeForm, rollNo: e.target.value.replace(/\D/g,'')})} required />
                        <input type="number" className="glass-input" placeholder="Total Fees Amount" value={feeForm.totalFees} onChange={e => setFeeForm({...feeForm, totalFees: e.target.value})} required />
                        <input type="number" className="glass-input" placeholder="Amount Paid Now" value={feeForm.paidFees} onChange={e => setFeeForm({...feeForm, paidFees: e.target.value})} required />
                        <input type="text" className="glass-input" placeholder="Month (e.g. April 2026)" value={feeForm.month} onChange={e => setFeeForm({...feeForm, month: e.target.value})} required />
                        {error && <p style={{ color: 'var(--accent-red)', fontSize: '0.85rem' }}>{error}</p>}
                        <button type="submit" className="btn-glass" disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" /> : 'Submit Payment Record'}
                        </button>
                    </form>
                </Modal>
            )}

            {activeModal === 'reset' && (
                <Modal title="☢️ SYSTEM WIPE" onClose={() => setActiveModal(null)}>
                    <div style={{ textAlign: 'center', padding: '1rem' }}>
                        <p style={{ color: 'var(--text-dim)', marginBottom: '2rem' }}>
                            Only HM accounts will persist. All other data will be purged.
                        </p>
                        <button onClick={handleResetSystem} className="btn-glass" style={{ background: 'var(--accent-red)', width: '100%', fontWeight: '900' }}>
                            {loading ? <Loader2 className="animate-spin" /> : 'AUTHORIZE FULL WIPE'}
                        </button>
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default HMDashboard;
