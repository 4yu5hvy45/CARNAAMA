import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Services from '../components/Services';
import Process from '../components/Process';
import Studio from '../components/Studio';

interface HomeProps {
    onBookNow: () => void;
}

const Home: React.FC<HomeProps> = ({ onBookNow }) => {
    return (
        <main className="w-full">
            <Hero onBookNow={onBookNow} />
            <Features />
            <Services />
            <Process />
            <Studio />
        </main>
    );
};

export default Home;