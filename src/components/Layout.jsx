import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
    return (
        <div className="glass-container" style={{ display: 'flex', minHeight: '100vh', overflow: 'hidden' }}>
            {/* Sidebar remains fixed on the left */}
            <div style={{ width: '280px', flexShrink: 0 }}>
                <Sidebar />
            </div>

            {/* Main Content Area */}
            <main style={{ 
                flex: 1, 
                height: '100vh', 
                overflowY: 'auto',
                padding: '2rem 3rem',
                position: 'relative'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    {children}
                </div>
                
                {/* Global Footer */}
                <footer style={{ 
                    marginTop: '4rem', 
                    padding: '2rem 0', 
                    borderTop: '1px solid var(--glass-border)', 
                    textAlign: 'center',
                    opacity: 0.6
                }}>
                    <p style={{ 
                        fontSize: '0.85rem', 
                        fontWeight: '800', 
                        letterSpacing: '2px', 
                        color: 'var(--text-dim)',
                        textTransform: 'uppercase'
                    }}>
                        Powered by <span style={{ color: 'var(--primary)' }}>Navu</span>
                    </p>
                </footer>
            </main>
        </div>
    );
};

export default Layout;

