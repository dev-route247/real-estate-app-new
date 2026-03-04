import React, { useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area
} from 'recharts';
import {
    TrendingUp, Users, Home as HomeIcon, DollarSign,
    Plus, Edit, Trash2, ExternalLink
} from 'lucide-react';
import { ANALYTICS_DATA } from '../data/mockData';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useProperties } from '../context/PropertyContext';
import { useAlert } from '../context/AlertContext';
import PropertyForm from '../components/PropertyForm';
import type { Property } from '../data/mockData';

const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const { properties, deleteProperty, addProperty, updateProperty } = useProperties();
    const { confirm } = useAlert();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProperty, setEditingProperty] = useState<Property | null>(null);

    if (!user) return (
        <div className="pt-32 text-center min-h-screen">
            <h1 className="text-2xl font-bold">Please log in to view dashboard</h1>
        </div>
    );

    const isAdmin = user.role === 'admin';

    const stats = [
        { label: 'Total Revenue', value: '$4.2M', icon: DollarSign, color: 'text-green-500' },
        { label: 'Active Listings', value: properties.length.toString(), icon: HomeIcon, color: 'text-blue-500' },
        { label: 'Total Leads', value: '1,284', icon: Users, color: 'text-purple-500' },
        { label: 'Monthly Growth', value: '+12.5%', icon: TrendingUp, color: 'text-emerald-500' },
    ];

    const handleEdit = (property: Property) => {
        setEditingProperty(property);
        setIsFormOpen(true);
    };

    const handleFormClose = () => {
        setIsFormOpen(false);
        setEditingProperty(null);
    };

    const handleFormSubmit = async (data: Omit<Property, 'id'>) => {
        if (editingProperty) {
            await updateProperty(editingProperty.id, data);
        } else {
            await addProperty(data);
        }
    };

    const handleDelete = async (id: string) => {
        const confirmed = await confirm(
            'Delete Property',
            'Are you sure you want to remove this property? This action cannot be undone.'
        );
        if (confirmed) {
            await deleteProperty(id);
        }
    };

    return (
        <div className="pt-24 pb-12 min-h-screen bg-background">
            <div className="container">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}</h1>
                        <p className="text-text-muted">Here's what's happening with your real estate portfolio today.</p>
                    </div>
                    {isAdmin && (
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="btn btn-hero-grad"
                        >
                            <Plus size={20} />
                            Add New Property
                        </button>
                    )}
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, i) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={stat.label}
                            className="glass-card p-6"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                                    <stat.icon size={24} />
                                </div>
                            </div>
                            <div>
                                <p className="text-text-muted text-sm font-medium">{stat.label}</p>
                                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Analytics Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    <div className="lg:col-span-2 glass-card p-6">
                        <h3 className="text-xl font-bold mb-6">Market Performance</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={ANALYTICS_DATA}>
                                    <defs>
                                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#16161a', border: '1px solid #ffffff10', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Area type="monotone" dataKey="views" stroke="#6366f1" fillOpacity={1} fill="url(#colorViews)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-xl font-bold mb-6">Recent Leads</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={ANALYTICS_DATA}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#16161a', border: '1px solid #ffffff10', borderRadius: '8px' }}
                                    />
                                    <Bar dataKey="leads" fill="#10b981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Table/Management Section */}
                <div className="glass-card overflow-hidden">
                    <div className="p-6 border-b border-border flex justify-between items-center">
                        <h3 className="text-xl font-bold">Manage Listings</h3>
                        <button className="text-primary text-sm font-semibold flex items-center gap-1 hover:underline">
                            View All <ExternalLink size={14} />
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-white/5">
                                    <th className="px-6 py-4 text-sm font-semibold text-text-muted text-left">Property</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-text-muted text-left">Location</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-text-muted text-left">Price</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-text-muted text-left">Status</th>
                                    <th className="px-6 py-4 text-sm font-semibold text-text-muted text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {properties.map((property) => (
                                    <tr key={property.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img src={property.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                                                <span className="font-medium text-white">{property.title}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-text-muted">{property.location}</td>
                                        <td className="px-6 py-4 font-semibold text-primary">${property.price.toLocaleString()}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 rounded-md bg-green-500/10 text-green-500 text-xs font-bold uppercase">
                                                Active
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-3">
                                                {isAdmin && (
                                                    <>
                                                        <button
                                                            onClick={() => handleEdit(property)}
                                                            className="p-2 hover:bg-white/10 rounded-lg text-text-muted transition-colors"
                                                        >
                                                            <Edit size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(property.id)}
                                                            className="p-2 hover:bg-red-500/10 rounded-lg text-red-500 transition-colors"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <PropertyForm
                isOpen={isFormOpen}
                onClose={handleFormClose}
                onSubmit={handleFormSubmit}
                initialData={editingProperty}
            />
        </div>
    );
};

export default Dashboard;
