import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CreditCard, CalendarCheck, BarChart3, User, LogOut, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Fees', icon: CreditCard, path: '/fees' },
        { name: 'Attendance', icon: CalendarCheck, path: '/attendance' },
        { name: 'Analytics', icon: BarChart3, path: '/analytics' },
        { name: 'Profile', icon: User, path: '/profile' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className="sidebar" style={{ 
            height: '100vh', 
            padding: '2.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '3.5rem' }}>
                <div style={{ 
                    padding: '8px', 
                    background: 'rgba(6, 182, 212, 0.1)', 
                    borderRadius: '12px', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center' 
                }}>
                    <GraduationCap size={28} color="var(--primary)" />
                </div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
                    EduConnect
                </h2>
            </div>

            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '0.875rem 1.25rem',
                            borderRadius: '12px',
                            color: isActive ? 'var(--primary)' : 'var(--text-dim)',
                            textDecoration: 'none',
                            fontWeight: isActive ? '700' : '500',
                            fontSize: '0.95rem'
                        })}
                    >
                        <item.icon size={20} />
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <button 
                onClick={handleLogout}
                className="nav-link" 
                style={{ 
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    padding: '0.875rem 1.25rem', borderRadius: '12px',
                    color: '#f87171', background: 'transparent', 
                    border: 'none', width: '100%', cursor: 'pointer', 
                    marginTop: 'auto', fontWeight: '600',
                    fontSize: '0.95rem'
                }}
            >
                <LogOut size={20} />
                <span>Logout</span>
            </button>
        </aside>
    );

};

export default Sidebar;
