import React, { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProperties } from '../context/PropertyContext';

const Home: React.FC = () => {
    const { properties, isLoading } = useProperties();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('All');
    const [selectedCity, setSelectedCity] = useState('All Cities');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const categories = ['All', 'House', 'Apartment', 'Villa'];
    const cities = ['All Cities', 'Malibu', 'Manhattan', 'Paris', 'London', 'Dubai'];

    const filteredProperties = properties.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTab = activeTab === 'All' || p.type === activeTab;
        const matchesCity = selectedCity === 'All Cities' || p.location.includes(selectedCity);
        return matchesSearch && matchesTab && matchesCity;
    });

    return (
        <main className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center z-20 pt-20 md:pt-0">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1470&auto=format&fit=crop"
                        className="w-full h-full object-cover scale-105"
                        alt="Hero Background"
                    />
                    <div className="hero-overlay" />
                </div>

                <div className="container relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 text-white text-glow leading-hero tracking-tight"
                    >
                        Find Your Future <br />
                        <span className="text-white italic">Perfect Living.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="hero-subtitle text-text-main max-w-3xl mx-auto mb-12 font-medium opacity-90"
                    >
                         Discover over 5,000+ premium properties around the world. Luxury,
                         elegance, and comfort tailored to your lifestyle.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-3xl mx-auto glass-search-lift p-1 rounded-2xl flex flex-col md:flex-row items-stretch gap-2"
                    >
                        <div className="flex-1 flex items-center gap-4 px-6 py-2 search-input-field rounded-xl group transition-all">
                            <Search className="text-text-main group-focus-within:text-primary transition-colors shrink-0" size={20} />
                            <input
                                type="text"
                                placeholder="Search by city, neighborhood, or address..."
                                className="flex-1 bg-transparent outline-none w-full text-text-main placeholder:text-text-muted font-medium py-2 search-input-element"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="relative">
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="w-full md:w-56 h-full flex items-center justify-between gap-4 px-6 py-2 search-input-field rounded-xl group transition-all"
                            >
                                <div className="flex items-center gap-2">
                                    <MapPin className="text-primary" size={20} />
                                    <span className="text-text-main font-medium truncate">{selectedCity}</span>
                                </div>
                                <motion.div animate={{ rotate: isDropdownOpen ? 180 : 0 }}>
                                    <ChevronDown className="text-text-muted" size={18} />
                                </motion.div>
                            </button>

                            <AnimatePresence>
                                {isDropdownOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)} />
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute top-full left-0 right-0 mt-2 z-50 glass rounded-2xl overflow-hidden p-2 min-w-[200px]"
                                        >
                                            {cities.map((city) => (
                                                <button
                                                    key={city}
                                                    onClick={() => { setSelectedCity(city); setIsDropdownOpen(false); }}
                                                    className={`w-full text-left px-4 py-3 rounded-xl transition-all ${selectedCity === city ? 'grad-primary text-white' : 'text-text-main hover:text-primary'}`}
                                                >
                                                    {city}
                                                </button>
                                            ))}
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>

                        <button className="btn btn-hero-grad px-10">Explore Now</button>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="pt-10 pb-24 container">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <div>
                        <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Our Properties</span>
                        <h2 className="text-2xl sm:text-4xl font-bold whitespace-nowrap">Recommended For You</h2>
                    </div>

                    <div className="flex items-center gap-1 glass p-1 rounded-xl overflow-x-auto no-scrollbar">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === cat ? 'grad-primary text-white' : 'text-text-muted hover:text-primary'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => <div key={i} className="h-96 rounded-3xl bg-white/5 animate-pulse" />)}
                    </div>
                ) : (
                    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProperties.map((property) => (
                            <PropertyCard key={property.id} property={property} />
                        ))}
                    </motion.div>
                )}

                {!isLoading && filteredProperties.length === 0 && (
                    <div className="text-center py-20 text-text-muted">No properties found.</div>
                )}
            </section>
        </main>
    );
};

export default Home;
