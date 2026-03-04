import React from 'react';
import type { Property } from '../data/mockData';
import { Bed, Bath, Maximize, Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface PropertyCardProps {
    property: Property;
    onWishlist?: (id: string) => void;
    onAddToCart?: (id: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onWishlist, onAddToCart }) => {
    const { user, updateUser } = useAuth();
    const navigate = useNavigate();

    const isWishlisted = user?.wishlist.includes(property.id);

    const handleWishlist = async (e: React.MouseEvent) => {
        e.preventDefault();
        if (!user) {
            navigate('/auth');
            return;
        }

        if (onWishlist) {
            onWishlist(property.id);
        } else {
            const newWishlist = isWishlisted
                ? user.wishlist.filter(id => id !== property.id)
                : [...user.wishlist, property.id];
            await updateUser({ ...user, wishlist: newWishlist });
        }
    };

    const handleAddToCart = async (e: React.MouseEvent) => {
        e.preventDefault();
        if (!user) {
            navigate('/auth');
            return;
        }

        if (onAddToCart) {
            onAddToCart(property.id);
        } else {
            await updateUser({ ...user, cart: [...user.cart, property.id] });
            // Optional: navigate('/cart');
        }
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card overflow-hidden group"
        >
            <div className="relative h-64 overflow-hidden">
                <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                    <span className="grad-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {property.type}
                    </span>
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                    <button
                        onClick={handleWishlist}
                        className={`p-2 rounded-full glass hover:bg-white transition-colors ${isWishlisted ? 'bg-white text-red-500' : 'text-white'}`}
                    >
                        <Heart size={18} className={isWishlisted ? 'fill-red-500' : ''} />
                    </button>
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-text-main group-hover:text-primary transition-colors">
                        {property.title}
                    </h3>
                    <span className="text-primary font-bold text-lg">
                        ${(property.price / 1000000).toFixed(1)}M
                    </span>
                </div>

                <p className="text-text-muted text-sm mb-4 flex items-center gap-1">
                    <span className="opacity-70">{property.location}</span>
                </p>

                <div className="flex justify-between items-center border-y border-border py-4 mb-6">
                    <div className="flex items-center gap-2 text-text-muted">
                        <Bed size={18} className="text-primary" />
                        <span className="text-xs font-medium">{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-2 text-text-muted">
                        <Bath size={18} className="text-primary" />
                        <span className="text-xs font-medium">{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-2 text-text-muted">
                        <Maximize size={18} className="text-primary" />
                        <span className="text-xs font-medium">{property.sqft} sqft</span>
                    </div>
                </div>

                <button
                    onClick={handleAddToCart}
                    className="btn btn-hero-grad w-full group/btn"
                >
                    <ShoppingCart size={18} className="transition-transform group-hover/btn:scale-110" />
                    {user?.cart.includes(property.id) ? 'Added to Cart' : 'Add to Cart'}
                </button>
            </div>
        </motion.div>
    );
};

export default PropertyCard;
