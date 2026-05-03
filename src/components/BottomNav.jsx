import React from 'react';
import { Home, Wallet, Bell, User } from 'lucide-react';

const BottomNav = ({ activeTab, setActiveTab }) => {
    const navItems = [
        { id: 'dashboard', label: 'Home', icon: Home },
        { id: 'fees', label: 'Fees', icon: Wallet },
        { id: 'analytics', label: 'Analytics', icon: Bell }, // Using analytics as notifications/bell in images
        { id: 'profile', label: 'Profile', icon: User },
    ];

    return (
        <div className="bottom-nav">
            {navItems.map((item) => {
                const Icon = item.icon;
                return (
                    <div 
                        key={item.id}
                        className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(item.id)}
                        style={{ cursor: 'pointer' }}
                    >
                        <Icon size={24} />
                        <span>{item.label}</span>
                    </div>
                );
            })}
        </div>
    );
};

export default BottomNav;
