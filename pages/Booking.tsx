import React from 'react';
import Icon from '../components/Icon';

const Booking: React.FC = () => {
    return (
        <main className="flex-grow flex items-center justify-center px-4 py-32 bg-background-dark min-h-screen">
            <div className="w-full max-w-2xl bg-surface-dark rounded-xl shadow-2xl overflow-hidden border border-border-dark relative">
                <div className="p-8 md:p-12">
                    <div className="mb-10 text-center">
                        <h1 className="text-3xl font-bold tracking-tight mb-2 uppercase text-white">Book Your Service</h1>
                        <p className="text-slate-400 text-sm">Experience premium automotive care for your vehicle.</p>
                    </div>
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        {/* Personal Details Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Full Name</label>
                                <input 
                                    type="text" 
                                    placeholder="John Doe" 
                                    className="w-full bg-background-dark border border-input-border rounded-lg px-4 py-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-600 text-white" 
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Phone Number</label>
                                <input 
                                    type="tel" 
                                    placeholder="+1 (555) 000-0000" 
                                    className="w-full bg-background-dark border border-input-border rounded-lg px-4 py-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-600 text-white" 
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email Address</label>
                            <input 
                                type="email" 
                                placeholder="john@example.com" 
                                className="w-full bg-background-dark border border-input-border rounded-lg px-4 py-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-600 text-white" 
                            />
                        </div>

                        {/* Vehicle Info Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Car Brand</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. Porsche" 
                                    className="w-full bg-background-dark border border-input-border rounded-lg px-4 py-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-600 text-white" 
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Car Model</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. 911 GT3" 
                                    className="w-full bg-background-dark border border-input-border rounded-lg px-4 py-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-600 text-white" 
                                />
                            </div>
                        </div>

                        {/* Service & Date Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Service Required</label>
                                <div className="relative">
                                    <select 
                                        className="w-full appearance-none bg-background-dark border border-input-border rounded-lg px-4 py-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-white"
                                        defaultValue=""
                                    >
                                        <option value="" disabled>Select Service</option>
                                        <option>PPF (Paint Protection Film)</option>
                                        <option>Ceramic Coating</option>
                                        <option>Graphene Coating</option>
                                        <option>Interior & Exterior Detailing</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400">
                                        <Icon name="expand_more" className="text-sm" />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Preferred Date</label>
                                <input 
                                    type="date" 
                                    className="w-full bg-background-dark border border-input-border rounded-lg px-4 py-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-white placeholder-slate-600 dark:[color-scheme:dark]" 
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Message (Optional)</label>
                            <textarea 
                                rows={3} 
                                placeholder="Tell us about specific concerns..." 
                                className="w-full bg-background-dark border border-input-border rounded-lg px-4 py-3 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-slate-600 resize-none text-white"
                            ></textarea>
                        </div>

                        {/* Toggle Section */}
                        <div className="flex items-center justify-between p-4 bg-background-dark/50 rounded-lg border border-input-border/30">
                            <div className="flex flex-col">
                                <span className="text-sm font-medium text-white">Request Free Inspection</span>
                                <span className="text-xs text-slate-500">Our experts will assess your vehicle first.</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all border-gray-600 peer-checked:bg-primary"></div>
                            </label>
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg transition-colors uppercase tracking-widest text-sm shadow-lg shadow-primary/25"
                        >
                            Confirm Booking
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
};

export default Booking;