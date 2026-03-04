import React, { useState } from 'react';
import { User as UserIcon, Mail, Phone, MapPin, Camera, Save, Heart, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useProperties } from '../context/PropertyContext';

const Profile: React.FC = () => {
    const { user, updateUser } = useAuth();
    const { properties } = useProperties();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '+1 234 567 890',
        location: 'San Francisco, CA'
    });

    if (!user) {
        return (
            <div className="pt-32 pb-12 min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Please log in to view your profile</h2>
                </div>
            </div>
        );
    }

    const wishlistProperties = properties.filter(p => user.wishlist.includes(p.id));

    const handleSave = async () => {
        await updateUser({
            ...user,
            name: formData.name,
            email: formData.email
        });
        setIsEditing(false);
    };

    const toggleWishlist = async (id: string) => {
        const newWishlist = user.wishlist.includes(id)
            ? user.wishlist.filter(item => item !== id)
            : [...user.wishlist, id];
        await updateUser({ ...user, wishlist: newWishlist });
    };

    return (
        <div className="pt-32 pb-12 min-h-screen bg-background">
            <div className="container max-w-5xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="glass-card p-8 text-center sticky top-32">
                            <div className="relative w-32 h-32 mx-auto mb-6">
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className="w-full h-full rounded-2xl object-cover border-2 border-primary"
                                />
                                <button className="absolute -bottom-2 -right-2 p-2 grad-primary rounded-lg text-white shadow-lg">
                                    <Camera size={16} />
                                </button>
                            </div>
                            <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
                            <p className="text-text-muted mb-4">{user.email}</p>

                            <div className="flex items-center justify-center gap-2 mb-6">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${user.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-green-500/10 text-green-500'}`}>
                                    {user.role} Account
                                </span>
                                {user.role === 'admin' && <ShieldCheck size={16} className="text-primary" />}
                            </div>

                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="btn btn-secondary w-full"
                            >
                                {isEditing ? 'Cancel Editing' : 'Edit Profile'}
                            </button>
                        </div>
                    </div>

                    {/* Profile Details & Wishlist */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="glass-card p-8">
                            <h3 className="text-xl font-bold mb-6">Account Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-muted">Full Name</label>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                                        <UserIcon size={18} className="text-primary" />
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            disabled={!isEditing}
                                            className="bg-transparent border-none outline-none w-full text-text-main disabled:opacity-70 py-2"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-muted">Email Address</label>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                                        <Mail size={18} className="text-primary" />
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            disabled={!isEditing}
                                            className="bg-transparent border-none outline-none w-full text-text-main disabled:opacity-70 py-2"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-muted">Phone Number</label>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                                        <Phone size={18} className="text-primary" />
                                        <input
                                            type="text"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            disabled={!isEditing}
                                            className="bg-transparent border-none outline-none w-full text-text-main disabled:opacity-70 py-2"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-text-muted">Location</label>
                                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                                        <MapPin size={18} className="text-primary" />
                                        <input
                                            type="text"
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                            disabled={!isEditing}
                                            className="bg-transparent border-none outline-none w-full text-text-main disabled:opacity-70 py-2"
                                        />
                                    </div>
                                </div>
                            </div>
                            {isEditing && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="mt-8"
                                >
                                    <button className="btn btn-hero-grad" onClick={handleSave}>
                                        <Save size={18} />
                                        Save Changes
                                    </button>
                                </motion.div>
                            )}
                        </div>

                        {/* Wishlist Preview */}
                        <div className="glass-card p-8">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold flex items-center gap-2">
                                    <Heart size={20} className="text-red-500 fill-red-500" />
                                    Your Wishlist
                                </h3>
                                <span className="text-sm text-text-muted">{wishlistProperties.length} Properties</span>
                            </div>

                            <div className="space-y-4">
                                {wishlistProperties.map((p) => (
                                    <div key={p.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <img src={p.image} className="w-16 h-16 rounded-xl object-cover" alt="" />
                                            <div>
                                                <h4 className="font-bold text-white">{p.title}</h4>
                                                <p className="text-xs text-text-muted italic">{p.location}</p>
                                                <p className="text-primary font-bold mt-1">${(p.price / 1000).toFixed(0)}k</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => toggleWishlist(p.id)}
                                            className="p-2 text-red-500 hover:scale-110 transition-all"
                                        >
                                            <Heart size={18} className="fill-red-500" />
                                        </button>
                                    </div>
                                ))}
                                {wishlistProperties.length === 0 && (
                                    <p className="text-text-muted italic text-center py-4">Your wishlist is empty.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
