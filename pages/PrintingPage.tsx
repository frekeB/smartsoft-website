
import React, { useState, useEffect, FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PRINTING_TESTIMONIALS } from '../constants';
import { PrintingService, Testimonial, Order } from '../types';
import { useCurrency } from '../contexts/CurrencyContext';
import { useData } from '../contexts/DataContext';
import Tooltip from '../components/Tooltip';
import CategoryFilterSidebar from '../components/CategoryFilterSidebar';
import { useAuth } from '../contexts/AuthContext';
import { useModal } from '../contexts/ModalContext';


// --- Page Section Components ---

const HeaderBanner: React.FC<{ onBookPrintJob: () => void }> = ({ onBookPrintJob }) => {
    const { banners } = useData();
    const banner = banners.find(b => b.page === 'printing') || {
        title: 'Professional Printing, Simplified',
        subtitle: 'From business cards to large banners, get high-quality prints delivered fast. Get an instant quote and order online in minutes.',
        imageUrl: 'https://picsum.photos/seed/printingbanner/1920/1080'
    };

    return (
        <div className="relative bg-dark py-16 md:py-20 overflow-hidden">
            <div className="absolute inset-0">
                <img className="w-full h-full object-cover opacity-40" src={banner.imageUrl} alt="Printing products collage" />
                <div className="absolute inset-0 bg-gradient-to-r from-dark to-transparent opacity-90" />
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight animate-fade-in-up opacity-0 text-white">{banner.title}</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-200 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>{banner.subtitle}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
                    <Tooltip text="Get an instant quote online">
                        <button onClick={onBookPrintJob} className="bg-primary text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform hover:scale-105 hover:bg-orange-600">
                            Get an Instant Quote
                        </button>
                    </Tooltip>
                    <Tooltip text="Need a custom design? Contact us!">
                        <Link to="/contact" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform hover:scale-105 hover:bg-white hover:text-primary transition-colors">
                            Book a Design
                        </Link>
                    </Tooltip>
                </div>
            </div>
        </div>
    );
};

const HowItWorksSection: React.FC = () => {
    const steps = [
        {
            icon: <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>,
            title: "1. Choose Product",
            description: "Select from our catalog."
        },
        {
            icon: <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>,
            title: "2. Upload Design",
            description: "Upload files or request design."
        },
        {
            icon: <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>,
            title: "3. Place Order",
            description: "Checkout securely."
        },
        {
            icon: <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2-2h8a1 1 0 001-1zM22 9h-4a1 1 0 00-1 1v6a1 1 0 001 1h4v1a2 2 0 01-2 2h-1.586a1 1 0 01-.707-.293l-1.414-1.414A1 1 0 0016 16.586V9a2 2 0 00-2-2h-1.586a1 1 0 00-.707.293l-1.414 1.414A1 1 0 0110 9.414V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2-2h8a1 1 0 001-1z"></path></svg>,
            title: "4. Fast Delivery",
            description: "Receive your prints."
        }
    ];
    return (
        <div className="py-8 bg-white dark:bg-darkcard border-b border-gray-100 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {steps.map((step, index) => (
                        <div key={step.title} className="text-center animate-fade-in-up opacity-0" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="flex justify-center items-center h-12 mb-2">{step.icon}</div>
                            <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight">{step.title}</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Updated ServiceCard with e-commerce style and new color scheme
const ServiceCard: React.FC<{ service: PrintingService, onOrderClick: (service: PrintingService) => void }> = ({ service, onOrderClick }) => {
    const { formatCurrency } = useCurrency();

    return (
        <div 
            className="group relative bg-white dark:bg-darkcard rounded-lg border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 overflow-hidden flex flex-col h-full cursor-pointer"
            onClick={() => onOrderClick(service)}
        >
            {/* Image Container - Product-first aspect ratio */}
            <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 dark:bg-gray-800">
                <img 
                    src={service.imageUrl} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    loading="lazy"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Desktop Hover Action */}
                <div className="absolute bottom-0 inset-x-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden md:flex justify-center z-10">
                     <button 
                        className="w-full bg-white text-dark font-bold py-2 px-4 rounded shadow-lg hover:bg-primary hover:text-white transition-colors text-sm"
                    >
                        Quick View
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-3 flex flex-col flex-grow">
                <div className="mb-1">
                    <span className="text-[10px] font-semibold tracking-wider text-gray-500 dark:text-gray-400 uppercase">{service.category}</span>
                </div>
                <h3 className="text-sm md:text-base font-bold text-gray-900 dark:text-gray-100 line-clamp-2 leading-tight mb-1 group-hover:text-primary transition-colors" title={service.title}>
                    {service.title}
                </h3>
                
                <div className="flex items-center justify-between mt-auto pt-2">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-wide text-gray-500 dark:text-gray-400">From</span>
                        <span className="text-lg font-bold text-primary leading-none">
                            {formatCurrency(service.basePrice)}
                        </span>
                    </div>
                    
                    {/* Mobile Cart Icon Button */}
                    <div className="md:hidden bg-gray-100 dark:bg-gray-700 p-2 rounded-full text-gray-900 dark:text-gray-100 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

// NEW: Product Preview Modal with 4 Image Gallery and Detailed Info
const ProductPreviewModal: React.FC<{ 
    isOpen: boolean; 
    onClose: () => void; 
    product: PrintingService | null; 
    onOrder: () => void; 
}> = ({ isOpen, onClose, product, onOrder }) => {
    const { formatCurrency } = useCurrency();
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);
    
    useEffect(() => {
        // Reset state when product changes
        setActiveImageIndex(0);
        setQuantity(1);
    }, [product]);

    if (!isOpen || !product) return null;

    // Use actual images from product if available, otherwise fall back to the main image or a placeholder
    // Filter out empty strings which might come from the admin 4-slot form
    const validImages = product.images?.filter(img => img && img.trim() !== '') || [];
    const images = validImages.length > 0 ? validImages : [product.imageUrl];

    // Prevent clicks inside modal from closing it
    const handleContentClick = (e: React.MouseEvent) => {
        e.stopPropagation();
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto animate-fade-in-up" onClick={onClose} style={{ animationDuration: '0.3s' }}>
             <div className="bg-white dark:bg-darkcard w-full max-w-6xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] relative" onClick={handleContentClick}>
                 
                 {/* Close Button (Mobile) */}
                 <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 bg-white/50 rounded-full md:hidden text-gray-800">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>

                 {/* Left: Image Gallery */}
                 <div className="w-full md:w-1/2 bg-gray-50 dark:bg-dark p-6 flex flex-col overflow-y-auto">
                      {/* Main Image */}
                      <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-white dark:bg-darkcard mb-4 relative group shadow-sm border border-gray-100 dark:border-gray-700">
                           <img src={images[activeImageIndex]} alt={product.title} className="w-full h-full object-contain p-2" />
                           <button className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-black/50 rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm opacity-0 group-hover:opacity-100">
                               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
                           </button>
                      </div>
                      {/* Thumbnails */}
                      <div className="grid grid-cols-4 gap-3">
                          {images.map((img, idx) => (
                              <button 
                                key={idx} 
                                onClick={() => setActiveImageIndex(idx)}
                                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all relative ${activeImageIndex === idx ? 'border-primary ring-2 ring-primary/20' : 'border-transparent hover:border-gray-300'}`}
                              >
                                  <img src={img} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                                  {activeImageIndex !== idx && <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors" />}
                              </button>
                          ))}
                          {images.length === 0 && (
                                <div className="col-span-4 text-center text-gray-400 text-sm py-4">No images available</div>
                          )}
                      </div>
                 </div>

                 {/* Right: Details */}
                 <div className="w-full md:w-1/2 p-8 overflow-y-auto bg-white dark:bg-darkcard flex flex-col">
                      {/* Close Button (Desktop) */}
                      <div className="hidden md:flex justify-end mb-2">
                           <Tooltip text="Close Preview">
                                <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                           </Tooltip>
                      </div>

                      {/* Header Info */}
                      <div>
                           <div className="flex items-center space-x-2 mb-3">
                               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-primary dark:bg-orange-900/30 dark:text-primary uppercase tracking-wide">
                                   {product.category}
                               </span>
                               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 uppercase tracking-wide">
                                   In Stock
                               </span>
                           </div>
                           <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 leading-tight">{product.title}</h2>
                           
                           {/* Ratings */}
                           <div className="flex items-center space-x-2 mb-6">
                               <div className="flex text-yellow-400">
                                   {[1,2,3,4,5].map(i => (
                                       <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                   ))}
                               </div>
                               <span className="text-sm text-gray-500 dark:text-gray-400 font-medium underline cursor-pointer hover:text-primary">124 Reviews</span>
                               <span className="text-gray-300 mx-2">|</span>
                               <span className="text-sm text-gray-500 dark:text-gray-400">500+ Orders</span>
                           </div>
                      </div>

                      {/* Price Section */}
                      <div className="mb-6 p-4 bg-secondary/30 dark:bg-gray-800/50 border border-secondary dark:border-gray-700 rounded-xl flex items-baseline space-x-3">
                          <span className="text-4xl font-extrabold text-primary">{formatCurrency(product.basePrice)}</span>
                          {product.pricePerUnit && (
                             <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                 + {formatCurrency(product.pricePerUnit)} per unit
                             </span>
                          )}
                      </div>

                      {/* Description & Specs */}
                      <div className="prose dark:prose-invert max-w-none mb-8 flex-grow">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Product Details</h3>
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm mb-4">{product.description}</p>
                          
                          <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Why Choose This?</h4>
                          <ul className="grid grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300">
                              <li className="flex items-center"><svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg> Premium Quality Material</li>
                              <li className="flex items-center"><svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg> Fast Turnaround Time</li>
                              <li className="flex items-center"><svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg> Vivid Color Reproduction</li>
                              <li className="flex items-center"><svg className="w-4 h-4 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg> Custom Finishing Options</li>
                          </ul>
                      </div>

                      {/* Actions */}
                      <div className="mt-auto border-t border-gray-100 dark:border-gray-700 pt-6 space-y-4">
                           {/* Quantity Placeholder */}
                           <div className="flex items-center justify-between">
                               <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantity</span>
                               <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
                                   <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">-</button>
                                   <span className="px-3 py-1 font-semibold text-gray-800 dark:text-white min-w-[2.5rem] text-center">{quantity}</span>
                                   <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">+</button>
                               </div>
                           </div>

                           <button 
                                onClick={onOrder}
                                className="w-full py-4 bg-primary hover:bg-orange-700 text-white font-bold rounded-xl shadow-lg text-lg transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center space-x-2"
                           >
                               <span>Proceed to Order</span>
                               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                           </button>
                           
                           <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
                               <span className="flex items-center"><svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/></svg> Secure Payment</span>
                               <span>•</span>
                               <span>Money Back Guarantee</span>
                           </div>
                      </div>
                 </div>
             </div>
        </div>
    );
};

const BookingModal: React.FC<{ isOpen: boolean; onClose: () => void; initialJobType: string }> = ({ isOpen, onClose, initialJobType }) => {
    const { formatCurrency } = useCurrency();
    const { currentUser } = useAuth();
    const { addOrder, printingServices } = useData();
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '', jobType: '', quantity: 1, file: null as File | null, delivery: 'Pickup' });
    const [cost, setCost] = useState(0);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentStep, setPaymentStep] = useState<'details' | 'processing' | 'confirmed'>('details');
    const deliveryFee = 10; 

    const inputBaseClasses = "w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary";
    const iconWrapperClasses = "absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400 dark:text-gray-500";
    
    // Icons...
    const UserIcon = () => <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
    const MailIcon = () => <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
    const PhoneIcon = () => <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;
    const LayersIcon = () => <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 9h16" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 12h16" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 15h16" /></svg>;
    const HashIcon = () => <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" /></svg>;
    const MapPinIcon = () => <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;

    useEffect(() => {
        if (isOpen) {
            setFormData(prev => ({ 
                ...prev, 
                jobType: initialJobType,
                name: currentUser?.name || '',
                email: currentUser?.email || '',
                phone: currentUser?.phone || ''
            }));
        } else {
            setFormData({ name: '', email: '', phone: '', address: '', jobType: '', quantity: 1, file: null, delivery: 'Pickup' });
        }
    }, [initialJobType, isOpen, currentUser]);

    useEffect(() => {
        const selectedService = printingServices.find(s => s.title === formData.jobType);
        if (selectedService && formData.quantity > 0) {
            let currentCost = selectedService.basePrice;
            if (selectedService.pricePerUnit) {
                currentCost += selectedService.pricePerUnit * formData.quantity;
            }
            if (formData.delivery === 'Delivery') {
                currentCost += deliveryFee;
            }
            setCost(currentCost);
        } else {
            setCost(0);
        }
    }, [formData.jobType, formData.quantity, formData.delivery, printingServices]);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: name === 'quantity' ? parseInt(value, 10) : value }));
    };
    
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setPaymentStep('details');
        setShowPaymentModal(true);
    };

    const handleConfirmPayment = () => {
        setPaymentStep('processing');
        setTimeout(() => {
            // Create Order in DataContext
            const newOrder: Order = {
                id: Date.now().toString(),
                customerName: formData.name,
                email: formData.email,
                serviceTitle: formData.jobType,
                quantity: formData.quantity,
                totalCost: cost,
                status: 'Pending',
                date: new Date().toISOString(),
                deliveryMethod: formData.delivery as 'Pickup' | 'Delivery'
            };
            addOrder(newOrder);
            setPaymentStep('confirmed');
        }, 2000);
    };

    const closePaymentModal = () => {
        setShowPaymentModal(false);
    };

    const completeAndClose = () => {
        setShowPaymentModal(false);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-900/70 backdrop-blur-sm flex items-center justify-center z-[110] p-4 transition-opacity duration-300" role="dialog" aria-modal="true" onClick={onClose}>
            <div 
                className="relative w-full max-w-4xl bg-white dark:bg-darkcard rounded-2xl shadow-2xl flex overflow-hidden animate-fade-in-up" 
                style={{animationDuration: '0.4s'}}
                onClick={(e) => e.stopPropagation()}
            >
                 {/* Info Panel */}
                 <div className="hidden lg:flex w-2/5 bg-gradient-to-tr from-primary to-orange-700 p-8 flex-col justify-center items-center text-center text-white">
                    <div className="animate-fade-in-up">
                        <h2 className="text-3xl font-bold">Quality Prints, Fast Turnaround</h2>
                        <p className="mt-4 leading-relaxed">From your design to your doorstep, we handle every step with precision and care. Get your instant quote and let's bring your vision to life.</p>
                    </div>
                </div>

                {/* Form Column */}
                <div className="w-full lg:w-3/5 relative p-8 sm:p-12 overflow-y-auto max-h-[90vh]">
                    <Tooltip text="Close window">
                        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 z-10" aria-label="Close modal">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </Tooltip>
                    
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Get an Instant Quote</h2>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Fill out the form below to order online.</p>
                    
                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        <div>
                            <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                            <div className="relative mt-1">
                                <span className={iconWrapperClasses}><UserIcon /></span>
                                <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required className={inputBaseClasses} placeholder="John Doe"/>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                                <div className="relative mt-1">
                                    <span className={iconWrapperClasses}><MailIcon /></span>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required className={inputBaseClasses} placeholder="you@example.com"/>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="phone" className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
                                <div className="relative mt-1">
                                    <span className={iconWrapperClasses}><PhoneIcon /></span>
                                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} required className={inputBaseClasses} placeholder="+234 800 000 0000"/>
                                </div>
                            </div>
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="jobType" className="text-sm font-medium text-gray-700 dark:text-gray-300">Job Type</label>
                                <div className="relative mt-1">
                                    <span className={iconWrapperClasses}><LayersIcon /></span>
                                    <select id="jobType" name="jobType" value={formData.jobType} onChange={handleInputChange} required className={`${inputBaseClasses} appearance-none`}>
                                        <option value="">Select a service</option>
                                        {printingServices.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                                    </select>
                                </div>
                            </div>
                             <div>
                                <label htmlFor="quantity" className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantity</label>
                                 <div className="relative mt-1">
                                    <span className={iconWrapperClasses}><HashIcon /></span>
                                    <input type="number" id="quantity" name="quantity" min="1" value={formData.quantity} onChange={handleInputChange} required className={inputBaseClasses} placeholder="1"/>
                                 </div>
                            </div>
                        </div>
                         <fieldset>
                             <legend className="text-sm font-medium text-gray-700 dark:text-gray-300">Delivery Option</legend>
                             <div className="mt-2 flex items-center space-x-4 text-gray-700 dark:text-gray-300">
                                <label className="flex items-center"><input type="radio" name="delivery" value="Pickup" checked={formData.delivery === 'Pickup'} onChange={handleInputChange} className="form-radio text-primary focus:ring-primary" /> <span className="ml-2">Pickup</span></label>
                                <label className="flex items-center"><input type="radio" name="delivery" value="Delivery" checked={formData.delivery === 'Delivery'} onChange={handleInputChange} className="form-radio text-primary focus:ring-primary"/> <span className="ml-2">Delivery (+{formatCurrency(deliveryFee)})</span></label>
                             </div>
                        </fieldset>
                        {formData.delivery === 'Delivery' && (
                             <div>
                                <label htmlFor="address" className="text-sm font-medium text-gray-700 dark:text-gray-300">Delivery Address</label>
                                <div className="relative mt-1">
                                    <span className={iconWrapperClasses}><MapPinIcon /></span>
                                    <textarea id="address" name="address" rows={2} value={formData.address} onChange={handleInputChange} required className={inputBaseClasses} placeholder="123 Main St, City, State"></textarea>
                                </div>
                            </div>
                        )}
                        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                            <div className="bg-secondary dark:bg-gray-700/50 rounded-lg p-3 flex justify-between items-center">
                                <h3 className="text-base font-bold text-gray-800 dark:text-white">Estimated Cost:</h3>
                                <p className="text-2xl font-extrabold text-primary">{formatCurrency(cost)}</p>
                            </div>
                            <Tooltip text="Proceed to payment">
                                <button type="submit" className="mt-5 w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-primary hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-gray-400 transition-colors" disabled={!formData.jobType || formData.quantity < 1}>
                                    <span>Place Order & Pay</span>
                                    <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                                </button>
                            </Tooltip>
                        </div>
                    </form>
                </div>

                {/* Payment Modal */}
                {showPaymentModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white dark:bg-darkcard rounded-lg shadow-xl p-8 max-w-md w-full">
                            {paymentStep === 'details' && (
                                 <>
                                    <h3 className="text-2xl font-bold text-center dark:text-white">Confirm Your Order</h3>
                                    <div className="mt-4 space-y-2 text-left dark:text-gray-300">
                                        <p><strong>Service:</strong> {formData.jobType}</p>
                                        <p><strong>Quantity:</strong> {formData.quantity}</p>
                                        <p><strong>Delivery:</strong> {formData.delivery}</p>
                                    </div>
                                    <div className="mt-6 text-center text-4xl font-extrabold text-primary">{formatCurrency(cost)}</div>
                                    <div className="mt-6 flex justify-between space-x-4">
                                        <Tooltip text="Cancel payment">
                                            <button onClick={closePaymentModal} className="w-1/2 py-2 px-4 rounded-md border border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600">Cancel</button>
                                        </Tooltip>
                                        <Tooltip text="Confirm and pay">
                                            <button onClick={handleConfirmPayment} className="w-1/2 py-2 px-4 rounded-md text-white bg-primary hover:bg-orange-700">Confirm Payment</button>
                                        </Tooltip>
                                    </div>
                                 </>
                            )}
                            {paymentStep === 'processing' && (
                                <div className="text-center">
                                    <svg className="animate-spin h-10 w-10 text-primary mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    <p className="mt-4 text-lg dark:text-white">Processing Payment...</p>
                                </div>
                            )}
                             {paymentStep === 'confirmed' && (
                                <div className="text-center">
                                    <svg className="w-16 h-16 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <h3 className="mt-4 text-2xl font-bold dark:text-white">Payment Successful!</h3>
                                    <p className="mt-2 text-gray-600 dark:text-gray-400">Your order is confirmed. A receipt has been sent to your email.</p>
                                    <Tooltip text="Finish and close">
                                      <button onClick={completeAndClose} className="mt-6 w-full py-2 px-4 rounded-md text-white bg-primary hover:bg-orange-700">Close</button>
                                    </Tooltip>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


const TestimonialsSection: React.FC = () => {
    const [current, setCurrent] = useState(0);
    const testimonials = PRINTING_TESTIMONIALS;

    const next = () => setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
    const prev = () => setCurrent(current === 0 ? testimonials.length - 1 : current - 1);

    return (
      <div className="py-16 lg:py-24 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold sm:text-4xl animate-fade-in-up opacity-0">Trusted by Businesses & Creatives</h2>
            <div className="mt-8">
                <div className="relative min-h-[20rem] flex items-center justify-center">
                    {testimonials.map((testimonial: Testimonial, index: number) => (
                        <div key={testimonial.id} className={`absolute transition-opacity duration-500 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'}`}>
                            <div className="max-w-3xl mx-auto">
                                <img className="w-24 h-24 rounded-full mx-auto shadow-lg border-2 border-primary" src={testimonial.imageUrl} alt={testimonial.name} />
                                <blockquote className="mt-6">
                                    <p className="text-xl italic text-gray-300">"{testimonial.quote}"</p>
                                    <footer className="mt-4">
                                        <p className="font-bold text-primary">{testimonial.name}</p>
                                        <p className="text-gray-400">{testimonial.role}</p>
                                    </footer>
                                </blockquote>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-center items-center mt-8 space-x-4">
                    <Tooltip text="Previous testimonial">
                        <button onClick={prev} className="inline-flex items-center justify-center px-5 py-2 border border-transparent text-base font-medium rounded-full text-white bg-white/10 hover:bg-white/20 transition-colors transform hover:scale-105" aria-label="Previous testimonial">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                            Prev
                        </button>
                    </Tooltip>
                    <Tooltip text="Next testimonial">
                        <button onClick={next} className="inline-flex items-center justify-center px-5 py-2 border border-transparent text-base font-medium rounded-full text-white bg-white/10 hover:bg-white/20 transition-colors transform hover:scale-105" aria-label="Next testimonial">
                            Next
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                        </button>
                    </Tooltip>
                </div>
            </div>
        </div>
    </div>
    );
};


// --- Main Printing Page Component ---
const PrintingPage: React.FC = () => {
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [initialJobType, setInitialJobType] = useState('');
    
    const location = useLocation();
    const { currentUser } = useAuth();
    const { openAuthModal } = useModal();
    const { printingServices } = useData(); // Use Context
    
    // State for filtering
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    
    // State for Product Preview
    const [previewProduct, setPreviewProduct] = useState<PrintingService | null>(null);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const query = params.get('q');
        if (query) {
            setSearchTerm(query);
        }
    }, [location.search]);

    const serviceCategories = ['All', ...new Set(printingServices.map(s => s.category))];

    const filteredServices = printingServices.filter(service => {
        const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
        const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              service.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // When user clicks a product card, show preview first
    const handleProductClick = (service: PrintingService) => {
        setPreviewProduct(service);
    };

    const handleClosePreview = () => {
        setPreviewProduct(null);
    };

    // Proceed from preview to booking
    const handleProceedToBook = () => {
        if (!currentUser) {
            openAuthModal('signup');
            // We keep the preview modal open or close it? 
            // Better to keep it open or reopen it after login?
            // Current flow: close preview, open auth. 
            // After auth success, user might need to click again. 
            // Ideal: Auth modal closes, then we proceed. But AuthModal is separate.
            // For now, let's close preview to show auth modal clearly.
            setPreviewProduct(null);
            return;
        }
        const jobType = previewProduct?.title || '';
        setPreviewProduct(null); // Close preview
        setInitialJobType(jobType); // Pre-fill booking form
        setIsBookingModalOpen(true); // Open booking
    };

    const handleBookPrintJob = () => {
        if (!currentUser) {
            openAuthModal('signup');
        } else {
            setInitialJobType('');
            setIsBookingModalOpen(true);
        }
    };
    
    const handleCloseBookingModal = () => {
        setIsBookingModalOpen(false);
    }

    return (
        <div className="bg-graylight dark:bg-dark">
            <HeaderBanner onBookPrintJob={handleBookPrintJob} />
            <HowItWorksSection />
            
            <div className="py-12 lg:py-16 bg-graylight dark:bg-dark">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-6 lg:gap-8">
                    <CategoryFilterSidebar
                        title="Filter Services"
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        categories={serviceCategories}
                        activeCategory={activeCategory}
                        setActiveCategory={setActiveCategory}
                    />
                    <main className="flex-1">
                        <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6 animate-fade-in-up font-sans">Our Print Catalog</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                            {filteredServices.map((service, index) => (
                                <div key={service.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s` }}>
                                    <ServiceCard service={service} onOrderClick={handleProductClick} />
                                </div>
                            ))}
                             {filteredServices.length === 0 && (
                                <p className="col-span-full text-center text-gray-500 dark:text-gray-400 py-16">No services found matching your criteria.</p>
                            )}
                        </div>
                    </main>
                </div>
            </div>

            <TestimonialsSection />
            
            {/* Modals */}
            <ProductPreviewModal 
                isOpen={!!previewProduct} 
                onClose={handleClosePreview} 
                product={previewProduct} 
                onOrder={handleProceedToBook} 
            />
            
            {currentUser && (
                <BookingModal 
                    isOpen={isBookingModalOpen} 
                    onClose={handleCloseBookingModal} 
                    initialJobType={initialJobType} 
                />
            )}
        </div>
    );
};

export default PrintingPage;
