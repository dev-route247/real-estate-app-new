import React from 'react';
import { ShoppingCart, Trash2, Plus, Minus, CreditCard, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useProperties } from '../context/PropertyContext';

const Cart: React.FC = () => {
    const { user, updateUser } = useAuth();
    const { properties } = useProperties();

    if (!user) {
        return (
            <div className="pt-32 pb-12 min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Please log in to view your cart</h2>
                    <Link to="/auth" className="btn btn-primary">Sign In</Link>
                </div>
            </div>
        );
    }

    // Map string array to objects with quantities
    const cartItemCounts = user.cart.reduce((acc, id) => {
        acc[id] = (acc[id] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const items = Object.entries(cartItemCounts).map(([id, quantity]) => {
        const property = properties.find(p => p.id === id);
        return property ? { ...property, quantity } : null;
    }).filter(item => item !== null) as any[];

    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const serviceFee = items.length > 0 ? 2500 : 0;
    const total = subtotal + serviceFee;

    const removeItem = async (id: string) => {
        const newCart = user.cart.filter(itemId => itemId !== id);
        await updateUser({ ...user, cart: newCart });
    };

    const updateQuantity = async (id: string, delta: number) => {
        let newCart = [...user.cart];
        if (delta > 0) {
            newCart.push(id);
        } else {
            const index = newCart.indexOf(id);
            if (index !== -1) {
                newCart.splice(index, 1);
            }
        }
        await updateUser({ ...user, cart: newCart });
    };

    return (
        <div className="pt-32 pb-12 min-h-screen">
            <div className="container">
                <h1 className="text-4xl font-bold mb-12">Reservation Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-6">
                        <AnimatePresence>
                            {items.map((item) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    key={item.id}
                                    className="glass-card p-6 flex flex-col md:flex-row gap-6 relative group"
                                >
                                    <img src={item.image} className="w-full md:w-48 h-32 object-cover rounded-xl" alt="" />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-text-muted hover:text-red-500 transition-colors p-2"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                        <p className="text-text-muted text-sm mb-4">{item.location}</p>
                                        <div className="flex flex-wrap justify-between items-center gap-4">
                                            <div className="flex items-center gap-4 glass rounded-lg px-2 py-1">
                                                <button
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="p-1 hover:text-primary transition-colors"
                                                >
                                                    <Minus size={16} />
                                                </button>
                                                <span className="font-bold w-4 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="p-1 hover:text-primary transition-colors"
                                                >
                                                    <Plus size={16} />
                                                </button>
                                            </div>
                                            <span className="text-xl font-bold text-primary">
                                                ${(item.price * item.quantity).toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {items.length === 0 && (
                            <div className="text-center py-20 glass-card">
                                <ShoppingCart size={48} className="mx-auto text-text-muted mb-4 opacity-20" />
                                <p className="text-xl text-text-muted mb-8">Your cart is currently empty.</p>
                                <Link to="/" className="btn btn-primary">
                                    <ArrowLeft size={18} />
                                    Return to Home
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-1">
                        <div className="glass-card p-8 sticky top-32">
                            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-text-muted">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-text-muted">
                                    <span>Service Fee</span>
                                    <span>${serviceFee.toLocaleString()}</span>
                                </div>
                                <div className="h-px bg-border my-2" />
                                <div className="flex justify-between text-xl font-bold text-white">
                                    <span>Total</span>
                                    <span>${total.toLocaleString()}</span>
                                </div>
                            </div>

                            <button className="btn btn-primary w-full py-4 text-lg" disabled={items.length === 0}>
                                <CreditCard size={20} />
                                Proceed to Checkout
                            </button>
                            <p className="text-xs text-text-muted text-center mt-6">
                                Secure 256-bit SSL encrypted payments
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
