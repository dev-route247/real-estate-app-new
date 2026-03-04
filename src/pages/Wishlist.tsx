import React from 'react';
import PropertyCard from '../components/PropertyCard';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useProperties } from '../context/PropertyContext';

const Wishlist: React.FC = () => {
    const { user, updateUser } = useAuth();
    const { properties } = useProperties();

    if (!user) {
        return (
            <div className="pt-32 pb-12 min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Please log in to view your wishlist</h2>
                    <Link to="/auth" className="btn btn-primary">Sign In</Link>
                </div>
            </div>
        );
    }

    const wishlistProperties = properties.filter(p => user.wishlist.includes(p.id));

    const handleRemove = async (id: string) => {
        const newWishlist = user.wishlist.filter(item => item !== id);
        await updateUser({ ...user, wishlist: newWishlist });
    };

    return (
        <div className="pt-32 pb-12 min-h-screen">
            <div className="container">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">My Wishlist</h1>
                        <p className="text-text-muted">You have {wishlistProperties.length} items saved for later.</p>
                    </div>
                    <Link to="/" className="btn btn-secondary">
                        Keep Browsing
                        <ArrowRight size={18} />
                    </Link>
                </div>

                {wishlistProperties.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {wishlistProperties.map((property) => (
                            <PropertyCard
                                key={property.id}
                                property={property}
                                onWishlist={() => handleRemove(property.id)}
                            />
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-32 glass-card"
                    >
                        <div className="w-20 h-20 grad-primary rounded-full flex items-center justify-center mx-auto mb-6">
                            <Heart size={32} className="text-white" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
                        <p className="text-text-muted mb-8">Save properties you love to view them here later.</p>
                        <Link to="/" className="btn btn-primary">
                            Explore Properties
                        </Link>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
