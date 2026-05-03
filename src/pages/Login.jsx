import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, User, GraduationCap, LogIn, UserPlus, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const { login, signup } = useAuth();
    
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState('Student');
    const [rollNo, setRollNo] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isLogin) {
                await login(email, password);
                navigate('/');
            } else {
                const profileData = { name, role };
                if (role === 'Student') profileData.rollNo = rollNo;
                await signup(email, password, profileData);
                alert('Signup successful! You can now log in.');
                setIsLogin(true);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            background: 'var(--bg-gradient)',
            padding: '2rem'
        }}>
            <div className="glass-card animate-slide-up" style={{ width: '100%', maxWidth: '450px' }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '0.5rem', background: 'linear-gradient(to right, white, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {isLogin ? 'Welcome Back' : 'Join EduConnect'}
                    </h1>
                    <p style={{ color: 'var(--text-dim)' }}>
                        {isLogin ? 'Login to your school portal' : 'Create your account to get started'}
                    </p>
                </div>

                {error && (
                    <div style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid var(--accent-red)', color: 'var(--accent-red)', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                        <AlertCircle size={18} />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {!isLogin && (
                        <>
                            <div style={{ position: 'relative' }}>
                                <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                                <input type="text" className="glass-input" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={{ paddingLeft: '3rem' }} required />
                            </div>
                            <select className="glass-input" value={role} onChange={(e) => setRole(e.target.value)} required>
                                <option value="Student">Student</option>
                                <option value="Teacher">Teacher</option>
                                <option value="HM">Headmaster</option>
                            </select>
                            {role === 'Student' && (
                                <div style={{ position: 'relative' }}>
                                    <Shield style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                                    <input type="text" className="glass-input" placeholder="Roll Number" value={rollNo} onChange={(e) => setRollNo(e.target.value)} style={{ paddingLeft: '3rem' }} required />
                                </div>
                            )}
                        </>
                    )}
                    
                    <div style={{ position: 'relative' }}>
                        <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input type="email" className="glass-input" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} style={{ paddingLeft: '3rem' }} required />
                    </div>
                    
                    <div style={{ position: 'relative' }}>
                        <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} size={18} />
                        <input type="password" className="glass-input" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ paddingLeft: '3rem' }} required />
                    </div>

                    <button className="btn-glass" type="submit" disabled={loading} style={{ width: '100%', height: '56px', marginTop: '1rem' }}>
                        {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
                        {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <button 
                        onClick={() => setIsLogin(!isLogin)} 
                        style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '700', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;

