import React from 'react';
import Icon from './Icon';

const Studio: React.FC = () => {
    const images = [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDXrfVoROD3F8VJd6IlOIQKAy2uqNEZO50O-2rFS23tgBSYmazVay6Z5KXclXNrZJgZfOQFNzsivxlcidXqXqi0VY_0fWUB9HGLR7Q6hk5ucGKqrGJIERsdFQZ5g-ukjRF3iWGlR1OExx6Oe8cH8ce2oPfsQ_RQhoePVL1y9Bu9-kKQ1smydKv2ybojDzkaPkfFUZo8tZSw8Cmfm4ASt9otiyg-Ir3uPtYz2wf8G4VxC2D3OTO8fnuwfkngLDqBrjGAXMlr_SGM8gE",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCN9mmdILJb2sE3qSb9txPgJvVas3eOoh6XVkELRMuHydN-MehAtlBjKbIFN72PZ8lGAmtXExtqRIwUy4Pt94oeZPAaqOg-US6EpzPRCPmg5fis0SqDrb7RQeIqZ4XHXm_BWRVw4s5EePqYYXoP7BYknYWfCVqd_m0JCPqptLeop-qi75K49QO4nFx4KME5Cq7mNV7gdeGFpTdMLDwcbDkPZws8FuVD0u3YEZDhiRgzPj9B9qvG-eP-iUaGcfRJgrNcBmqW8NmAMog",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD4d1lzqMV5WVwfIK5XnsHByY9e3--8q6b7WG2EjUcRC_95SeOdhEg1JyHzQJid98Qe97d4EBEZoCHzwjX_diaqsZvgPYQwhOAQ8QgrFUF5g6P--Ik3j8Ol6k0-3QulfeMHI8kXVqbV9XU3KQ9M5N7r8uVdUCPWNIUBb3WCGHXduBYa2TOWH5jcxxXYbvhghCSP4o6Y0GrinBWjN74OwciRZKehmofT_0es0Sdgo7ljWbS8mjLCQ5oJ6GH_Cd8VRt6S1eGqo-j-ECc",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAW7sqnrpCXQNHf3ITEl5kfnMC-LS3SfNdJqwxGgN00VTe51tmQYEFCtA7fbpX7-h2vHC9lPlrEgaym3fAlq3Sed4QzR9OYwsU0zyRWacVOF0QEpovwx5lfKmiJ6lgXC-R4wFPVG5o0EXuyifKsHx_7bN7Ik3wU7yqWk_7ZXdLpZI5g1TAzs1PAFVI7DcvUyhHmkZRbjgQ-4UXgvMByZZSnBIKd_b9277Ox7mt8igo9r2O47eKrdgc6zRjMYQXlpHjhwro4uv8pHg4"
    ];

    return (
        <section id="studio" className="py-24 px-6 lg:px-40 bg-surface-dark/20">
            <div className="flex items-end justify-between mb-12">
                <div className="flex flex-col gap-2">
                    <h2 className="text-4xl font-black uppercase tracking-tight text-white">Live Studio</h2>
                    <p className="text-slate-400">Real-time snapshots from our active workshop.</p>
                </div>
                <button className="flex items-center gap-2 text-primary font-bold hover:underline">
                    Follow Instagram <Icon name="trending_flat" />
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((src, idx) => (
                    <div 
                        key={idx}
                        className="aspect-square bg-cover bg-center rounded-lg grayscale hover:grayscale-0 transition-all duration-300"
                        style={{ backgroundImage: `url('${src}')` }}
                    />
                ))}
            </div>
            
            <div className="mt-20 border-y border-border-dark py-12 flex flex-wrap justify-between gap-12">
                {[
                    { val: "500+", label: "Vehicles Detailed" },
                    { val: "4.8+", label: "Customer Rating" },
                    { val: "10+", label: "Years Experience" },
                    { val: "100%", label: "Satisfaction" },
                ].map((stat, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                        <span className="text-4xl font-black text-primary italic">{stat.val}</span>
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{stat.label}</span>
                    </div>
                ))}
            </div>

            <div className="mt-12 flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale contrast-125">
                 <div className="flex items-center gap-2">
                    <Icon name="garage" className="text-4xl text-white" />
                    <span className="font-bold text-xl uppercase text-white">BMW</span>
                </div>
                <div className="flex items-center gap-2">
                    <Icon name="car_repair" className="text-4xl text-white" />
                    <span className="font-bold text-xl uppercase text-white">Audi</span>
                </div>
                <div className="flex items-center gap-2">
                    <Icon name="tire_repair" className="text-4xl text-white" />
                    <span className="font-bold text-xl uppercase text-white">Toyota</span>
                </div>
                 <div className="flex items-center gap-2">
                    <Icon name="directions_car" className="text-4xl text-white" />
                    <span className="font-bold text-xl uppercase text-white">Hyundai</span>
                </div>
            </div>
        </section>
    );
};

export default Studio;