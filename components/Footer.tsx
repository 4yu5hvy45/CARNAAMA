import React from 'react';
import Icon from './Icon';

const Footer: React.FC = () => {
    return (
        <footer id="contact" className="bg-surface-dark py-20 px-6 lg:px-40 border-t border-border-dark mt-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                <div className="col-span-2 flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <Icon name="precision_manufacturing" className="text-primary text-3xl" />
                        <h2 className="text-2xl font-black tracking-tighter uppercase">CARNAAMA</h2>
                    </div>
                    <p className="text-slate-400 max-w-sm">
                        Elevating automotive standards. We provide premium protection solutions for car owners who demand nothing but perfection.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="size-10 rounded-lg bg-background-dark flex items-center justify-center hover:bg-primary transition-colors text-white">
                            <Icon name="camera_alt" className="text-xl" />
                        </a>
                        <a href="#" className="size-10 rounded-lg bg-background-dark flex items-center justify-center hover:bg-primary transition-colors text-white">
                            <Icon name="share" className="text-xl" />
                        </a>
                        <a href="#" className="size-10 rounded-lg bg-background-dark flex items-center justify-center hover:bg-primary transition-colors text-white">
                            <Icon name="mail" className="text-xl" />
                        </a>
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <h4 className="font-bold uppercase tracking-widest text-primary text-sm">Services</h4>
                    <ul className="flex flex-col gap-3 text-sm text-slate-400">
                        <li><a href="#" className="hover:text-white transition-colors">PPF Installation</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Ceramic Coating</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Graphene Coating</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Interior Detailing</a></li>
                    </ul>
                </div>

                <div className="flex flex-col gap-6">
                    <h4 className="font-bold uppercase tracking-widest text-primary text-sm">Location</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        1, AB Rd, near Choithram Mandi,<br/>
                        I.D.A Scheme No.59, Amitesh Nagar,<br/>
                        Krishi Mandi, Indore, Madhya Pradesh 452014
                    </p>
                    <div className="w-full h-32 rounded-lg bg-background-dark border border-border-dark overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQeWLRVJQmfXdsMeplC2v3RAMxd0ccPXDq-3ZP57521NaPcMuHVUSyP9yXef_bcuqWqOBg5gNsA0HO90Nhn0eIUBG8DsOrAazwMQIJCFl9815c3E-kKTBbhP-UjxjqAenvhfDSWZ4CocwWpg1G9wzopmdUusCkNY5YTiIJFHlA7wfWbdKqeq1XelGaq8_8AVdOi3UUYmWvD64OIgt-hdFy6QZwWvwAWO8YeOn4YZ4BzUX9topQp7TEG0EAQpQvdmvHVp9MwWYkkqE" 
                            alt="Map location" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="mt-20 pt-8 border-t border-border-dark flex flex-col md:flex-row justify-between gap-4 text-xs text-slate-500 uppercase font-black tracking-widest">
                <span>© 2024 CARNAAMA DETAILING STUDIO. ALL RIGHTS RESERVED.</span>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;