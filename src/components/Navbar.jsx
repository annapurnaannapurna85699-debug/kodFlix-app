import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

const Navbar = () => {
    const date = new Date();
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-US', options).toUpperCase();

    return (
        <nav className="navbar">
            <div className="nav-links">
                <div style={{
                    color: 'var(--primary)',
                    fontWeight: '900',
                    fontSize: '1.8rem',
                    letterSpacing: '-2px',
                    marginRight: '20px'
                }}>NETFLIX</div>

                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginRight: '40px', fontWeight: '400', opacity: 0.6 }}>
                    | {formattedDate}
                </div>

                <div className="nav-item active">Home</div>
                <div className="nav-item">Movies</div>
                <div className="nav-item">TV Shows</div>
                <div className="nav-item">My List</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                <Search size={22} style={{ cursor: 'pointer', opacity: 0.8 }} />
                <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '4px',
                    background: 'linear-gradient(45deg, #4e54c8, #8f94fb)',
                    cursor: 'pointer'
                }}></div>
                <ChevronDown size={18} style={{ cursor: 'pointer', opacity: 0.6 }} />
            </div>
        </nav>
    );
};

export default Navbar;
