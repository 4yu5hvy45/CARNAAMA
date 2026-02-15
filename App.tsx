import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Booking from './pages/Booking';

const App: React.FC = () => {
    // Simple state-based routing
    const [page, setPage] = useState<'home' | 'booking'>('home');

    // Handle initial hash routing
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash;
            if (hash === '#booking') {
                setPage('booking');
            } else {
                setPage('home');
            }
        };

        // Listen for hash changes
        window.addEventListener('hashchange', handleHashChange);
        
        // Check initial hash
        handleHashChange();

        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const navigate = (newPage: string) => {
        if (newPage === 'booking') {
            window.location.hash = 'booking';
        } else {
            // For home, we might want to preserve other hashes like #services if they exist in a full router,
            // but for this simple SPA, resetting to top or just empty hash is fine.
            window.location.hash = '';
            window.scrollTo(0, 0);
        }
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col font-display bg-background-light dark:bg-background-dark">
            <Header onNavigate={navigate} activePage={page} />
            
            {page === 'home' ? (
                <Home onBookNow={() => navigate('booking')} />
            ) : (
                <Booking />
            )}
            
            <Footer />
        </div>
    );
};

export default App;