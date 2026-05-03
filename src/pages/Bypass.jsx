import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, User, GraduationCap } from 'lucide-react';

const Bypass = () => {
    const navigate = useNavigate();

    const handleBypass = (role) => {
        const dummyUsers = {
            'HM': { id: 'hm123', name: 'Principal Sharma', role: 'HM' },
            'Teacher': { id: 'teacher123', name: 'Demo Teacher', role: 'Teacher' },
            'Student': { id: 'student123', name: 'Alex J.', role: 'Student' }
        };

        const user = dummyUsers[role];
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', 'mock-token-123');
        
        const path = role === 'HM' ? '/hm' : role === 'Teacher' ? '/teacher' : '/student';
        navigate(path);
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
            <h1 className="animate-slide-up" style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem', background: 'linear-gradient(to right, white, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Quick Access
            </h1>
            <p className="animate-slide-up" style={{ color: 'var(--text-dim)', marginBottom: '3rem', fontSize: '1.1rem' }}>Select a role to bypass authentication for verification.</p>
            
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }} className="animate-fade-in">
                <BypassCard 
                    title="Headmaster" 
                    icon={Shield} 
                    color="var(--primary)" 
                    onClick={() => handleBypass('HM')} 
                />
                <BypassCard 
                    title="Teacher" 
                    icon={GraduationCap} 
                    color="var(--secondary)" 
                    onClick={() => handleBypass('Teacher')} 
                />
                <BypassCard 
                    title="Student" 
                    icon={User} 
                    color="var(--accent)" 
                    onClick={() => handleBypass('Student')} 
                />
            </div>
        </div>
    );
};

const BypassCard = ({ title, icon: Icon, color, onClick }) => (
    <button onClick={onClick} className="glass-card" style={{ 
        width: '200px', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        gap: '1.5rem',
        cursor: 'pointer',
        border: 'none',
        color: 'white'
    }}>
        <div style={{ 
            width: '60px', 
            height: '60px', 
            borderRadius: '16px', 
            background: `${color}20`, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: color
        }}>
            <Icon size={32} />
        </div>
        <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>{title}</span>
    </button>
);

export default Bypass;

