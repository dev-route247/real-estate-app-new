import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Heart, LayoutDashboard, ShoppingCart, Menu, X, Sun, Moon, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const location = useLocation();

    useEffect(() => {
        if (isOpen) {
            document.body.classList.add('overflow-y-hidden');
        } else {
            document.body.classList.remove('overflow-y-hidden');
        }
        return () => document.body.classList.remove('overflow-y-hidden');
    }, [isOpen]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Wishlist', path: '/wishlist', icon: Heart },
        { name: 'Cart', path: '/cart', icon: ShoppingCart },
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'nav-scrim py-5'}`}>
            <div className="container flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 grad-primary rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                        <Home className="text-white w-6 h-6" />
                    </div>
                    <span className={`text-xl font-bold ${(scrolled || theme === 'light') ? 'text-text-main' : 'text-white'}`}>Estate Hub</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary py-2 ${(scrolled || theme === 'light')
                                    ? (location.pathname === link.path ? 'text-text-main' : 'text-text-main/70')
                                    : 'text-white'
                                    }`}
                            >
                                <link.icon size={18} />
                                {link.name}
                                {link.name === 'Cart' && user && user.cart.length > 0 && (
                                    <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full grad-primary text-[10px] flex items-center justify-center text-white font-bold shadow-sm">
                                        {user.cart.length}
                                    </span>
                                )}
                                {location.pathname === link.path && (
                                    <motion.div layoutId="nav-underline" className="absolute top-full left-0 right-0 h-0.5 grad-primary" />
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 pl-4 border-l border-border">
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-lg transition-colors ${(scrolled || theme === 'light')
                                ? 'glass text-text-main hover:text-primary'
                                : 'text-white hover:bg-white/10'
                                }`}
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link to="/profile" className="flex items-center gap-2 group">
                                    <img src={user.avatar} className="w-9 h-9 rounded-full object-cover border-2 border-primary/20 group-hover:border-primary transition-colors" alt="" />
                                    <span className={`text-sm font-semibold hidden lg:block ${(scrolled || theme === 'light') ? 'text-text-main' : 'text-white'}`}>{user.name}</span>
                                </Link>
                                <button
                                    onClick={logout}
                                    className="p-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
                                >
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/signin" className="btn btn-hero-grad px-6 py-2">
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>

                {/* Mobile Controls */}
                <div className="flex md:hidden items-center gap-4">
                    <button
                        onClick={toggleTheme}
                        className={`p-2 rounded-lg transition-colors ${(scrolled || theme === 'light')
                            ? 'glass text-text-main hover:text-primary'
                            : 'text-white hover:bg-white/10'
                            }`}
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <button
                        className={`transition-colors ${(scrolled || theme === 'light') ? 'text-text-main' : 'text-white'}`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[51] md:hidden"
                        />

                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-surface z-[52] p-8 md:hidden shadow-2xl flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-12">
                                <span className="text-xl font-bold text-text-main">Estate Hub</span>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 rounded-xl glass text-text-main"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {user && (
                                <div className="mb-8 p-4 rounded-2xl bg-white/5 border border-border">
                                    <div className="flex items-center gap-4">
                                        <img src={user.avatar} className="w-12 h-12 rounded-full object-cover border-2 border-primary" alt="" />
                                        <div>
                                            <h4 className="font-bold text-text-main">{user.name}</h4>
                                            <p className="text-sm text-text-muted">{user.role}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col gap-6">
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={link.path}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Link
                                            to={link.path}
                                            className={`flex items-center gap-4 text-2xl font-bold transition-all ${location.pathname === link.path ? 'text-primary' : 'text-text-main hover:text-primary'}`}
                                            onClick={() => setIsOpen(false)}
                                        >
                                            <div className={`p-3 rounded-xl ${location.pathname === link.path ? 'grad-primary text-white' : 'glass'}`}>
                                                <div className="relative">
                                                    <link.icon size={24} />
                                                    {link.name === 'Cart' && user && user.cart.length > 0 && (
                                                        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full grad-primary text-xs flex items-center justify-center text-white font-bold shadow-md border-2 border-surface">
                                                            {user.cart.length}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-auto pt-8 border-t border-border flex flex-col gap-4">
                                {user ? (
                                    <button
                                        onClick={() => { logout(); setIsOpen(false); }}
                                        className="flex items-center justify-center gap-2 w-full p-4 rounded-2xl bg-red-500/10 text-red-500 font-bold"
                                    >
                                        <LogOut size={20} /> Sign Out
                                    </button>
                                ) : (
                                    <Link
                                        to="/signin"
                                        onClick={() => setIsOpen(false)}
                                        className="btn btn-hero-grad w-full py-4 text-center font-bold"
                                    >
                                        Sign In
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
