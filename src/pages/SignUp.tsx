import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, User, ShieldCheck, ArrowRight, Github, Chrome, Briefcase, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const SignUp: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<'user' | 'admin'>('user');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await register({ name, email, role });
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.message || 'An error occurred during registration');
        } finally {
            setIsLoading(false);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                stiffness: 100
            }
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-background px-4 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="w-full max-w-md relative z-10 px-4"
            >
                <div className="glass-card p-12">
                    <motion.div variants={itemVariants} className="text-center mb-10">
                        <div className="w-16 h-16 grad-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
                            <UserCircle className="text-white w-8 h-8" />
                        </div>
                        <h1 className="text-4xl font-bold bg-hero-grad bg-clip-text text-transparent mb-3">
                            Create Account
                        </h1>
                        <p className="text-text-muted">
                            Join Estate Hub to find your perfect home
                        </p>
                    </motion.div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <motion.div variants={itemVariants}>
                            <label className="block text-sm font-semibold text-text-main mb-2 ml-1">Full Name</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="text"
                                    required
                                    className="input-field pl-12 input-icon-pad py-3.5 bg-white/5 border-border focus:border-primary/50 transition-all rounded-xl w-full"
                                    placeholder="Emma Anderson"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <label className="block text-sm font-semibold text-text-main mb-2 ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="email"
                                    required
                                    className="input-field pl-12 input-icon-pad py-3.5 bg-white/5 border-border focus:border-primary/50 transition-all rounded-xl w-full"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <label className="block text-sm font-semibold text-text-main mb-2 ml-1">Role (For Demo)</label>
                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('user')}
                                    className={`flex-1 py-3 px-4 rounded-xl border transition-all flex items-center justify-center gap-2 font-medium ${role === 'user' ? 'border-primary bg-primary/10 text-primary shadow-lg shadow-primary/10' : 'border-border text-text-muted hover:bg-white/5'}`}
                                >
                                    <User size={18} /> User
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('admin')}
                                    className={`flex-1 py-3 px-4 rounded-xl border transition-all flex items-center justify-center gap-2 font-medium ${role === 'admin' ? 'border-primary bg-primary/10 text-primary shadow-lg shadow-primary/10' : 'border-border text-text-muted hover:bg-white/5'}`}
                                >
                                    <Briefcase size={18} /> Admin
                                </button>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <label className="block text-sm font-semibold text-text-main mb-2 ml-1">Password</label>
                            <div className="relative group">
                                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="password"
                                    required
                                    className="input-field pl-12 input-icon-pad py-3.5 bg-white/5 border-border focus:border-primary/50 transition-all rounded-xl w-full"
                                    placeholder="••••••••"
                                />
                            </div>
                        </motion.div>

                        {error && (
                            <motion.p
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="text-red-500 text-sm font-medium bg-red-500/10 p-3 rounded-lg border border-red-500/20"
                            >
                                {error}
                            </motion.p>
                        )}

                        <motion.button
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isLoading}
                            type="submit"
                            className="btn btn-hero-grad w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-primary/20 disabled:opacity-70 mt-4"
                        >
                            {isLoading ? 'Creating Account...' : 'Create Account'}
                            {!isLoading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                        </motion.button>
                    </form>

                    <motion.div variants={itemVariants} className="mt-8">
                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-border"></span>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-surface px-4 text-text-muted font-medium tracking-widest">Or register with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-border hover:bg-white/5 transition-all font-medium text-sm">
                                <Chrome size={18} /> Google
                            </button>
                            <button className="flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-border hover:bg-white/5 transition-all font-medium text-sm">
                                <Github size={18} /> GitHub
                            </button>
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="mt-8 text-center">
                        <p className="text-text-muted font-medium">
                            Already have an account?{' '}
                            <Link to="/signin" className="text-primary font-bold hover:underline">
                                Sign In
                            </Link>
                        </p>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default SignUp;
