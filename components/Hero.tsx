import React from 'react';
import { ServiceItem } from '../types';

interface HeroProps {
    onBookNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
    return (
        <section className="relative h-[85vh] w-full flex items-center justify-start pt-20 px-6 lg:px-40 overflow-hidden">
            {/* Background */}
            <div 
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundImage: `linear-gradient(to right, rgba(18,18,18,0.95) 20%, rgba(18,18,18,0.3) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuBoW3bvhR9IKwqd9T6BHwR1Dp1ENEQ13sLtUySFs_087fm6UfHIkdi2fiujC7cQJBoqF4aDpmwB03QrMU37kSGhomlzBHN3u1NK0csFArnX3-0pg4aVI2K3BVzrw-ekPnj0z2zUNcAN2hde9_iXtE3dv2_2hXglTJLSG1HhpMH6QfqUKCvxPO5cOcLac6cRON9oOC8mTn69hawWJHRIgz-F3I3sWXcfYaVPaJmR_YwXq4jUeOxy7ICGZfKMFqCL6EIQ77Xr7E4KEgE')`
                }}
            />

            {/* Content */}
            <div className="relative z-10 max-w-3xl flex flex-col gap-6 animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold tracking-widest uppercase w-fit">
                    Certified Detailing Center
                </div>
                <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight uppercase text-white">
                    Premium Car <br/><span className="text-primary">Protection</span> & Detailing
                </h1>
                <p className="text-lg text-slate-400 max-w-xl font-medium">
                    PPF | Ceramic | Graphene | Complete Restoration. Experience the pinnacle of automotive care in our dust-free, controlled environment.
                </p>
                <div className="flex flex-wrap gap-4 mt-4">
                    <button 
                        onClick={onBookNow}
                        className="bg-primary text-white px-8 py-4 rounded-lg text-base font-black uppercase tracking-wider hover:scale-105 transition-transform"
                    >
                        Book Inspection
                    </button>
                    <a 
                        href="#services"
                        className="bg-surface-dark border border-border-dark text-white px-8 py-4 rounded-lg text-base font-black uppercase tracking-wider hover:bg-border-dark transition-colors inline-block"
                    >
                        View Services
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;