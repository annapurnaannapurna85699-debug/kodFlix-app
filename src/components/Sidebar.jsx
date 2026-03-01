import React from 'react';
import { Home, Search, Monitor, Film, TrendingUp, Plus, X } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const menuItems = [
        { icon: Search, label: 'Search' },
        { icon: Home, label: 'Home', active: true },
        { icon: Monitor, label: 'TV Shows' },
        { icon: Film, label: 'Movies' },
        { icon: TrendingUp, label: 'Trending' },
        { icon: Plus, label: 'My List' },
    ];

    return (
        <div style={{
            position: 'fixed',
            left: 0,
            top: 0,
            bottom: 0,
            width: 'var(--sidebar-width)',
            backgroundColor: '#000',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '40px 0',
            zIndex: 100,
            borderRight: '1px solid rgba(255,255,255,0.05)'
        }}>
            <div style={{ marginBottom: '60px' }}>
                <div style={{
                    color: 'var(--primary)',
                    fontWeight: 800,
                    fontSize: '1.5rem',
                    letterSpacing: '-1px',
                    fontFamily: 'Outfit, sans-serif'
                }}><Search size={24} style={{ opacity: 0 }} /></div>
            </div>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '35px',
                flex: 1
            }}>
                {menuItems.map((item, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.2, color: '#fff' }}
                        style={{
                            color: item.active ? 'var(--primary)' : 'var(--text-secondary)',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '4px',
                            transition: 'color 0.2s'
                        }}
                    >
                        <item.icon size={26} strokeWidth={item.active ? 3 : 2} />
                    </motion.div>
                ))}
            </div>

            <motion.div
                whileHover={{ scale: 1.2, color: '#fff' }}
                style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
                <X size={26} />
            </motion.div>
        </div>
    );
};

export default Sidebar;
