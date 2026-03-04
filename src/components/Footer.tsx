import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin, Github, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full bg-surface border-t mt-auto">
            <div className="container py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Section */}
                    <div className="flex flex-col gap-4">
                        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-text-main">
                            <div className="p-2 grad-primary rounded-lg">
                                <Building2 size={24} className="text-white" />
                            </div>
                            <span>Estate <span className="text-primary">Hub</span></span>
                        </Link>
                        <p className="text-text-muted text-sm leading-relaxed">
                            Redefining the real estate experience with modern technology and premium service. Find your dream home with ease.
                        </p>
                        <div className="flex gap-4 mt-2">
                            <a href="#" className="p-2 glass rounded-full hover:text-primary transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="p-2 glass rounded-full hover:text-primary transition-colors">
                                <Github size={18} />
                            </a>
                            <a href="#" className="p-2 glass rounded-full hover:text-primary transition-colors">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-text-main font-bold mb-6">Quick Links</h3>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <Link to="/" className="text-text-muted hover:text-primary transition-colors text-sm">Home</Link>
                            </li>
                            <li>
                                <Link to="/dashboard" className="text-text-muted hover:text-primary transition-colors text-sm">Dashboard</Link>
                            </li>
                            <li>
                                <Link to="/wishlist" className="text-text-muted hover:text-primary transition-colors text-sm">Wishlist</Link>
                            </li>
                            <li>
                                <Link to="/cart" className="text-text-muted hover:text-primary transition-colors text-sm">Property Cart</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-text-main font-bold mb-6">Support</h3>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Help Center</a>
                            </li>
                            <li>
                                <a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Terms of Service</a>
                            </li>
                            <li>
                                <a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Privacy Policy</a>
                            </li>
                            <li>
                                <a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">Cookie Policy</a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-text-main font-bold mb-6">Contact Us</h3>
                        <ul className="flex flex-col gap-4">
                            <li className="flex items-start gap-3 text-text-muted text-sm">
                                <Mail size={18} className="text-primary shrink-0" />
                                <span>support@estatehub.com</span>
                            </li>
                            <li className="flex items-start gap-3 text-text-muted text-sm">
                                <Phone size={18} className="text-primary shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-start gap-3 text-text-muted text-sm">
                                <MapPin size={18} className="text-primary shrink-0" />
                                <span>123 Elevation Way, Tech District,<br />San Francisco, CA 94105</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted uppercase tracking-widest">
                    <p>© 2026 Estate Hub. All rights reserved.</p>
                    <div className="flex items-center gap-1">
                        Made with <Heart size={12} className="text-red-500 fill-red-500" /> by the Antigravity Team
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
