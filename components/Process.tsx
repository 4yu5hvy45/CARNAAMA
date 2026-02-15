import React from 'react';
import Icon from './Icon';

const Process: React.FC = () => {
    return (
        <section id="process" className="py-24 px-6 lg:px-40 bg-surface-dark/30">
            {/* Graphene Deep Dive Part */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                <div className="relative rounded-xl overflow-hidden aspect-video mat-shadow border border-border-dark">
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkNtBoB1ZYa-lzyH22jjRgNyElcJCKm9FZl_LjYPg3DQJwfstD5K3E3no212m97pLoyN8KjdrxXO-SzeAAJslUMTB2ybsmYeSWOUL541qlDw7quATcTNASW_3qwWa53EfUz1pf7xl6ybhTHE83Bbsq8wn6Gi4CvhRd3FgrlaZ_ZNWV74WZwO-GOkvCiSERCiRkXtH377n11Fe5zeReYGBfrI8iZbTp7G0IFICtLg-7Ko"
                        alt="Macro water beading" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-4 bg-background-dark/80 backdrop-blur-sm p-4 border-l-4 border-primary rounded">
                        <p className="text-primary text-xs font-black uppercase tracking-widest">Hydrophobic Effect</p>
                        <p className="text-white text-lg font-bold">120° Contact Angle</p>
                    </div>
                </div>
                <div className="flex flex-col gap-6">
                    <h2 className="text-4xl font-black tracking-tight uppercase text-white">Why Graphene?</h2>
                    <p className="text-slate-400">Graphene is a one-atom-thick layer of carbon atoms arranged in a hexagonal lattice. It's the strongest material in the world, now engineered for your car.</p>
                    <ul className="space-y-4">
                        <ProcessFeature icon="thermostat" title="Extreme Heat Resistance" desc="Reduces surface temperature by up to 15°C." />
                        <ProcessFeature icon="water_drop" title="Anti-Static & Water Spotting" desc="Less dust attraction compared to standard ceramic." />
                        <ProcessFeature icon="shield_moon" title="10H Hardness Protection" desc="Unrivaled chemical and UV shielding for up to 5 years." />
                    </ul>
                </div>
            </div>

            {/* Steps Part */}
            <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-5xl font-black uppercase tracking-tight mb-4 text-white">Our Technical Process</h2>
                <p className="text-slate-400">Step-by-step transparency in how we transform your vehicle.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                <div className="hidden md:block absolute top-[24px] left-0 w-full h-px bg-border-dark -z-10"></div>
                {[
                    { step: 1, title: 'Inspection', desc: 'Paint depth analysis & defect mapping' },
                    { step: 2, title: 'Decon', desc: 'Clay bar & iron fallout removal' },
                    { step: 3, title: 'Correction', desc: 'Multi-stage machine polishing' },
                    { step: 4, title: 'Application', desc: 'Coating or film installation' },
                    { step: 5, title: 'Quality Check', desc: 'Infrared curing & final inspection' }
                ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center gap-4">
                         <div className={`size-12 rounded-full flex items-center justify-center font-bold text-lg ring-8 ring-background-dark z-10 ${idx === 0 ? 'bg-primary text-white' : 'bg-surface-dark border-2 border-primary text-white'}`}>
                            {item.step}
                        </div>
                        <h5 className="font-bold uppercase tracking-wide text-sm text-white">{item.title}</h5>
                        <p className="text-xs text-slate-500 px-4 italic">{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

const ProcessFeature: React.FC<{ icon: string; title: string; desc: string }> = ({ icon, title, desc }) => (
    <li className="flex items-center gap-4">
        <Icon name={icon} className="text-primary bg-primary/10 p-2 rounded-lg" />
        <div>
            <h5 className="font-bold text-white">{title}</h5>
            <p className="text-xs text-slate-500">{desc}</p>
        </div>
    </li>
);

export default Process;