import React from 'react';
import Icon from './Icon';
import { NavLink } from '../types';

interface HeaderProps {
    onNavigate: (page: string) => void;
    activePage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, activePage }) => {
    const links: NavLink[] = [
        { label: 'Services', href: '#services' },
        { label: 'Process', href: '#process' },
        { label: 'Studio', href: '#studio' },
        { label: 'Contact', href: '#contact' },
    ];

    return (
        <header className="fixed top-0 z-50 w-full border-b border-border-dark bg-background-dark/80 backdrop-blur-md px-6 lg:px-20 py-4 flex items-center justify-between">
            <div 
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => onNavigate('home')}
            >
                <Icon name="precision_manufacturing" className="text-primary text-3xl" />
                <h2 className="text-xl font-black tracking-tighter uppercase">CARNAAMA</h2>
            </div>
            
            {activePage === 'home' && (
                <nav className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <a 
                            key={link.label}
                            href={link.href} 
                            className="text-sm font-medium hover:text-primary transition-colors text-slate-200"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            )}

            <div className="flex items-center gap-4">
                <button 
                    onClick={() => onNavigate('booking')}
                    className="bg-primary hover:bg-red-700 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all uppercase tracking-wide"
                >
                    Book Inspection
                </button>
            </div>
        </header>
    );
};

export default Header;