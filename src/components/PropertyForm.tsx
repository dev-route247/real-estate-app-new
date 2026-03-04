import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Home, MapPin, DollarSign, Bed, Bath, Maximize, FileText, ChevronDown } from 'lucide-react';
import { StorageService } from '../lib/api';
import type { Property } from '../data/mockData';

interface PropertyFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (property: Omit<Property, 'id'>) => Promise<void>;
    initialData?: Property | null;
}

const PropertyForm: React.FC<PropertyFormProps> = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [location, setLocation] = useState('');
    const [beds, setBeds] = useState('');
    const [baths, setBaths] = useState('');
    const [sqft, setSqft] = useState('');
    const [type, setType] = useState<'House' | 'Apartment' | 'Villa'>('House');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title);
            setPrice(initialData.price.toString());
            setLocation(initialData.location);
            setBeds(initialData.beds?.toString() || '');
            setBaths(initialData.baths?.toString() || '');
            setSqft(initialData.sqft?.toString() || '');
            setType(initialData.type);
            setDescription(initialData.description);
            setPreview(initialData.image);
        } else {
            resetForm();
        }
    }, [initialData, isOpen]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // If adding new, image is required. If editing, it's optional.
        if (!initialData && !image) return;

        setIsSubmitting(true);
        try {
            let imageUrl = initialData?.image || '';
            if (image) {
                imageUrl = await StorageService.uploadImage(image);
            }

            await onSubmit({
                title,
                price: parseFloat(price),
                location,
                beds: parseInt(beds),
                baths: parseInt(baths),
                sqft: parseInt(sqft),
                type,
                description,
                image: imageUrl,
                featured: initialData?.featured || false
            });
            resetForm();
            onClose();
        } catch (error) {
            console.error('Error saving property:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setTitle('');
        setPrice('');
        setLocation('');
        setBeds('');
        setBaths('');
        setSqft('');
        setType('House');
        setDescription('');
        setImage(null);
        setPreview(null);
    };

    const hasChanges = () => {
        if (!initialData) return !!image; // For new properties, image is required

        return (
            title !== initialData.title ||
            price !== initialData.price.toString() ||
            location !== initialData.location ||
            beds !== (initialData.beds?.toString() || '') ||
            baths !== (initialData.baths?.toString() || '') ||
            sqft !== (initialData.sqft?.toString() || '') ||
            type !== initialData.type ||
            description !== initialData.description ||
            !!image
        );
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="modal-overlay">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 z-0"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="modal-content z-10"
                    >
                        {/* Header */}
                        <div className="modal-header">
                            <div className="flex items-center gap-3">
                                <div>
                                    <h2 className="text-xl font-bold">{initialData ? 'Edit Property' : 'Add New Property'}</h2>
                                    <p className="text-xs text-text-muted">
                                        {initialData ? 'Update your property details' : 'Broadcast your property to the world'}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors text-text-muted hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Form Body */}
                        <div className="modal-body p-6 custom-scrollbar">
                            <form id="property-form" onSubmit={handleSubmit} className="space-y-8 pb-4">
                                {/* Image Upload Area */}
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold text-text-main flex items-center gap-2">
                                        Media Gallery
                                        {!initialData && <span className="text-[10px] uppercase tracking-widest text-primary font-bold px-1.5 py-0.5 bg-primary/10 rounded">Required</span>}
                                    </label>
                                    <div
                                        onClick={() => document.getElementById('image-upload')?.click()}
                                        className={`group relative aspect-video w-full rounded-2xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center gap-3 cursor-pointer overflow-hidden
                                            ${preview ? 'border-primary' : 'border-border hover:border-primary/50 hover:bg-primary/5'}`}
                                    >
                                        {preview ? (
                                            <>
                                                <img src={preview} alt="Preview" className="w-full h-full object-contain bg-black/20" />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-full text-white">
                                                        <Upload size={24} />
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="text-center p-6">
                                                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/10 group-hover:border-primary/30 transition-colors">
                                                    <Upload className="text-text-muted group-hover:text-primary transition-colors" size={28} />
                                                </div>
                                                <p className="text-sm font-medium text-text-main">Click to upload cover photo</p>
                                                <p className="text-xs text-text-muted mt-1">High resolution images work best</p>
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            id="image-upload"
                                            hidden
                                            accept="image/*"
                                            onChange={handleImageChange}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Title */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-text-main">Property Name</label>
                                        <div className="relative group">
                                            <Home className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                                            <input
                                                required
                                                className="input-field pl-11"
                                                placeholder="e.g. Skyline Penthouse"
                                                value={title}
                                                onChange={e => setTitle(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-text-main">Price Range (USD)</label>
                                        <div className="relative group">
                                            <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                                            <input
                                                required
                                                type="number"
                                                className="input-field pl-11"
                                                placeholder="1,250,000"
                                                value={price}
                                                onChange={e => setPrice(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-text-main">Global Location</label>
                                    <div className="relative group">
                                        <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                                        <input
                                            required
                                            className="input-field pl-11"
                                            placeholder="City, Country"
                                            value={location}
                                            onChange={e => setLocation(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Details Grid */}
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-text-main">Beds</label>
                                        <div className="relative group">
                                            <Bed className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={16} />
                                            <input
                                                required
                                                type="number"
                                                className="input-field pl-10 pr-4"
                                                value={beds}
                                                onChange={e => setBeds(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-text-main">Baths</label>
                                        <div className="relative group">
                                            <Bath className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={16} />
                                            <input
                                                required
                                                type="number"
                                                className="input-field pl-10 pr-4"
                                                value={baths}
                                                onChange={e => setBaths(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-text-main">Sqft</label>
                                        <div className="relative group">
                                            <Maximize className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={16} />
                                            <input
                                                required
                                                type="number"
                                                className="input-field pl-10 pr-4"
                                                value={sqft}
                                                onChange={e => setSqft(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Type */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-text-main">Property Category</label>
                                        <div className="relative">
                                            <select
                                                className="input-field appearance-none"
                                                value={type}
                                                onChange={e => setType(e.target.value as any)}
                                            >
                                                <option value="House">Residential House</option>
                                                <option value="Apartment">Modern Apartment</option>
                                                <option value="Villa">Exclusive Villa</option>
                                            </select>
                                            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" size={18} />
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-text-main">Property Narrative</label>
                                    <div className="relative group">
                                        <FileText className="absolute left-3.5 top-3.5 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                                        <textarea
                                            required
                                            className="input-field pl-11 min-h-[120px] py-3.5 resize-none"
                                            placeholder="Tell the story of this property..."
                                            value={description}
                                            onChange={e => setDescription(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </form>
                        </div>

                        {/* Footer */}
                        <div className="modal-footer">
                            <button
                                type="button"
                                onClick={onClose}
                                className="btn btn-secondary flex-1 h-12 rounded-xl"
                            >
                                Discard
                            </button>
                            <button
                                type="submit"
                                form="property-form"
                                disabled={isSubmitting || !hasChanges()}
                                className="btn btn-hero-grad flex-1 h-12 rounded-xl disabled:opacity-40 disabled:scale-100 disabled:filter-none"
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                        <span>{initialData ? 'Updating...' : 'Publishing...'}</span>
                                    </div>
                                ) : (
                                    <span>{initialData ? 'Update Property' : 'Publish Property'}</span>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default PropertyForm;
