import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Bed, Bath, Maximize, Heart, ShoppingCart, MapPin, Home } from 'lucide-react';
import { PropertyService } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useProperties } from '../context/PropertyContext';
import PropertyCard from '../components/PropertyCard';
import type { Property } from '../data/mockData';

const PropertyDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();
    const { properties } = useProperties();
    const [property, setProperty] = useState<Property | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProperty = async () => {
            if (!id) return;
            setIsLoading(true);
            const data = await PropertyService.getById(id);
            setProperty(data);
            setIsLoading(false);
        };
        fetchProperty();
    }, [id]);

    const isWishlisted = user?.wishlist.includes(id || '');
    const isInCart = user?.cart.includes(id || '');

    const handleWishlist = async () => {
        if (!user) { navigate('/auth'); return; }
        const newWishlist = isWishlisted
            ? user.wishlist.filter(wId => wId !== id)
            : [...user.wishlist, id!];
        await updateUser({ ...user, wishlist: newWishlist });
    };

    const handleAddToCart = async () => {
        if (!user) { navigate('/auth'); return; }
        if (!isInCart) {
            await updateUser({ ...user, cart: [...user.cart, id!] });
        }
    };

    const similarProperties = property
        ? properties.filter(p => p.type === property.type && p.id !== property.id).slice(0, 3)
        : [];

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-background pt-24">
                <div className="container">
                    <div className="h-[50vh] rounded-3xl bg-white/5 animate-pulse mb-8" />
                    <div className="h-8 w-64 rounded-xl bg-white/5 animate-pulse mb-4" />
                    <div className="h-6 w-48 rounded-xl bg-white/5 animate-pulse mb-8" />
                    <div className="grid grid-cols-3 gap-6 mb-8">
                        {[1, 2, 3].map(i => <div key={i} className="h-24 rounded-2xl bg-white/5 animate-pulse" />)}
                    </div>
                </div>
            </div>
        );
    }

    // Not found state
    if (!property) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center flex-col gap-6">
                <Home size={64} className="text-text-muted" />
                <h1 className="text-2xl font-bold">Property Not Found</h1>
                <p className="text-text-muted">The property you're looking for doesn't exist or has been removed.</p>
                <button onClick={() => navigate('/')} className="btn btn-hero-grad">
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Image */}
            <div className="relative h-[55vh] min-h-[400px] w-full overflow-hidden">
                <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{
                    background: 'linear-gradient(to top, var(--background) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)'
                }} />

                {/* Back Button */}
                <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => navigate(-1)}
                    className="absolute top-24 left-6 md:left-12 p-3 rounded-2xl glass text-white hover:bg-white/10 transition-colors z-10"
                >
                    <ArrowLeft size={22} />
                </motion.button>

                {/* Type Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-24 right-6 md:right-12 z-10"
                >
                    <span className="grad-primary text-white text-sm font-bold px-4 py-2 rounded-full uppercase tracking-wider">
                        {property.type}
                    </span>
                </motion.div>
            </div>

            {/* Content */}
            <div className="container relative" style={{ marginTop: '-6rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    {/* Title & Price Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-black mb-3 text-text-main">
                                {property.title}
                            </h1>
                            <div className="flex items-center gap-2 text-text-muted">
                                <MapPin size={18} className="text-primary" />
                                <span className="font-medium">{property.location}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-text-muted text-sm font-medium mb-1">Listed Price</p>
                            <p className="text-3xl md:text-4xl font-black text-primary">
                                ${property.price.toLocaleString()}
                            </p>
                        </div>
                    </div>

                    {/* Stats Bar */}
                    <div className="grid grid-cols-3 gap-4 md:gap-6 mb-10">
                        {[
                            { icon: Bed, label: 'Bedrooms', value: property.beds },
                            { icon: Bath, label: 'Bathrooms', value: property.baths },
                            { icon: Maximize, label: 'Square Feet', value: property.sqft.toLocaleString() },
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.1 }}
                                className="glass-card p-5 md:p-6 text-center"
                            >
                                <stat.icon size={24} className="text-primary mx-auto mb-2" />
                                <p className="text-2xl font-bold text-text-main">{stat.value}</p>
                                <p className="text-text-muted text-sm font-medium">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Description & Actions */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                        <div className="lg:col-span-2">
                            <h2 className="text-2xl font-bold mb-4">About This Property</h2>
                            <p className="text-text-muted leading-relaxed text-lg">
                                {property.description}
                            </p>

                            {/* Property Highlights */}
                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <div className="glass-card p-4">
                                    <p className="text-sm text-text-muted font-medium">Property Type</p>
                                    <p className="text-lg font-bold text-text-main">{property.type}</p>
                                </div>
                                <div className="glass-card p-4">
                                    <p className="text-sm text-text-muted font-medium">Price per sqft</p>
                                    <p className="text-lg font-bold text-text-main">
                                        ${Math.round(property.price / property.sqft).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Sidebar */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="glass-card p-6 h-fit sticky top-28"
                        >
                            <h3 className="text-xl font-bold mb-6">Interested?</h3>
                            <div className="space-y-3">
                                <button
                                    onClick={handleAddToCart}
                                    className="btn btn-hero-grad w-full py-3"
                                >
                                    <ShoppingCart size={20} />
                                    {isInCart ? 'Added to Cart' : 'Add to Cart'}
                                </button>
                                <button
                                    onClick={handleWishlist}
                                    className={`btn w-full py-3 border ${isWishlisted
                                        ? 'bg-red-500/10 text-red-500 border-red-500/30'
                                        : 'btn-secondary'
                                        }`}
                                >
                                    <Heart size={20} className={isWishlisted ? 'fill-red-500' : ''} />
                                    {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                                </button>
                            </div>
                            <div className="mt-6 pt-6 border-t border-border">
                                <p className="text-text-muted text-sm text-center">
                                    Contact us for viewing appointments
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Similar Properties */}
                    {similarProperties.length > 0 && (
                        <div className="pb-24">
                            <div className="flex justify-between items-end mb-8">
                                <div>
                                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">
                                        You May Also Like
                                    </span>
                                    <h2 className="text-2xl md:text-3xl font-bold">Similar Properties</h2>
                                </div>
                                <Link to="/" className="text-primary text-sm font-semibold hover:underline">
                                    View All →
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {similarProperties.map(p => (
                                    <PropertyCard key={p.id} property={p} />
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default PropertyDetail;
