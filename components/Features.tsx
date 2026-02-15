import React from 'react';
import Icon from './Icon';

const Features: React.FC = () => {
    return (
        <section className="py-24 px-6 lg:px-40 bg-background-dark">
            <div className="flex flex-col gap-4 mb-16">
                <h2 className="text-primary text-sm font-black tracking-[0.2em] uppercase">Why Choose Carnaama</h2>
                <h3 className="text-3xl lg:text-5xl font-black tracking-tight text-white">Precision. Protection. Performance.</h3>
                <p className="text-slate-400 max-w-2xl text-lg">
                    We combine chemical engineering with artistic precision to deliver a finish that doesn't just look good, but lasts for years.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <FeatureCard 
                    icon="verified"
                    title="Certified Products"
                    description="We exclusively use world-class, laboratory-tested detailing chemicals from industry leaders like Gyeon and Koch Chemie."
                />
                <FeatureCard 
                    icon="engineering"
                    title="Experienced Technicians"
                    description="Our specialists undergo rigorous training in multi-stage paint correction and microscopic surface preparation."
                />
                <FeatureCard 
                    icon="fluorescent"
                    title="Controlled Lighting Studio"
                    description="High-CRI LED panel lighting setup ensures we see every swirl, scratch, and hologram that others miss."
                />
            </div>
        </section>
    );
};

const FeatureCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="p-8 rounded-xl bg-surface-dark border border-border-dark hover:border-primary/50 transition-colors group">
        <Icon name={icon} className="text-4xl text-primary mb-6 block group-hover:scale-110 transition-transform" />
        <h4 className="text-xl font-bold mb-3 text-white">{title}</h4>
        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
);

export default Features;