
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TESTIMONIALS } from '../constants'; 
import { Testimonial } from '../types';
import Tooltip from '../components/Tooltip';
import { useAuth } from '../contexts/AuthContext';
import { useModal } from '../contexts/ModalContext';
import { useData } from '../contexts/DataContext';

const HeroSection: React.FC = () => {
    const { banners } = useData();
    // Filter banners for home page
    const homeBanners = banners.filter(b => b.page === 'home');
    // Fallback if no banners exist
    const displayBanners = homeBanners.length > 0 ? homeBanners : [{
        id: 0,
        page: 'home',
        title: 'Welcome to Smartsoft',
        subtitle: 'Innovate. Learn. Create.',
        imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop',
        ctaText: 'Get Started',
        ctaLink: '/contact'
    }];

    const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
    const { currentUser } = useAuth();
    const { openAuthModal } = useModal();
    const navigate = useNavigate();

    const handleGetStarted = () => {
        if (currentUser) {
            navigate('/academy');
        } else {
            openAuthModal('signup');
        }
    };

    const goToSlide = useCallback((index: number) => {
        const newIndex = (index + displayBanners.length) % displayBanners.length;
        setCurrentMediaIndex(newIndex);
    }, [displayBanners.length]);


    useEffect(() => {
        const intervalId = setInterval(() => {
            goToSlide(currentMediaIndex + 1);
        }, 8000); // Change slide every 8 seconds

        return () => clearInterval(intervalId);
    }, [currentMediaIndex, goToSlide]);

    const currentSlide = displayBanners[currentMediaIndex];

    return (
        <div className="relative h-[60vh] md:h-[90vh] text-white overflow-hidden">
            {/* Media Slides */}
            {displayBanners.map((media, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentMediaIndex ? 'opacity-100' : 'opacity-0'}`}
                    aria-hidden={index !== currentMediaIndex}
                >
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url('${media.imageUrl}')` }}
                    />
                </div>
            ))}

            <div className="absolute inset-0 bg-black bg-opacity-60"></div>
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                    {currentSlide.title}
                </h1>
                <p className="mt-4 max-w-3xl text-lg md:text-xl text-gray-200 animate-fade-in-up opacity-0" style={{ animationDelay: '0.5s' }}>
                    {currentSlide.subtitle}
                </p>
                {currentSlide.ctaText && (
                    <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: '0.8s' }}>
                        {currentSlide.ctaLink === '/contact' && !currentUser ? (
                             <Tooltip text="Create an account to get started">
                               <button 
                                   onClick={handleGetStarted} 
                                   className="bg-smart-blue text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform hover:scale-105 hover:bg-smart-blue-dark"
                               >
                                   {currentSlide.ctaText}
                               </button>
                           </Tooltip>
                        ) : (
                            <Tooltip text={currentSlide.ctaText}>
                                <Link to={currentSlide.ctaLink || '#'} className="bg-smart-blue text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition-transform hover:scale-105 hover:bg-smart-blue-dark">
                                    {currentSlide.ctaText}
                                </Link>
                            </Tooltip>
                        )}
                    </div>
                )}
            </div>

            {/* Navigation Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
                {displayBanners.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentMediaIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white'}`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
             {/* Navigation Arrows */}
            <Tooltip text="Previous">
                <button
                    onClick={() => goToSlide(currentMediaIndex - 1)}
                    className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 bg-white/20 text-white p-3 rounded-full hover:bg-white/40 transition-colors"
                    aria-label="Previous slide"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
            </Tooltip>
            <Tooltip text="Next">
                <button
                    onClick={() => goToSlide(currentMediaIndex + 1)}
                    className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 bg-white/20 text-white p-3 rounded-full hover:bg-white/40 transition-colors"
                    aria-label="Next slide"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
            </Tooltip>
        </div>
    );
};

const AboutPreviewSection: React.FC = () => (
    <div className="py-16 lg:py-24 bg-white dark:bg-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="animate-fade-in-up opacity-0">
                    <h2 className="text-base text-smart-blue dark:text-blue-400 font-semibold tracking-wide uppercase">About Us</h2>
                    <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight sm:text-4xl">Your Partner in Growth & Creativity</p>
                    <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Smartsoft Technologies is a Nigerian-based tech and design company transforming creativity into practical digital and print solutions. We combine technology, innovation, and expertise to deliver results that empower individuals and businesses.</p>
                    <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Our mission is to equip people with digital skills while helping brands communicate their value through world-class printing and branding.</p>
                    <div className="mt-6">
                        <Link to="/about" className="text-smart-blue hover:text-smart-blue-dark dark:text-blue-400 dark:hover:text-blue-300 font-semibold transition-colors duration-300">
                            Read More &rarr;
                        </Link>
                    </div>
                </div>
                <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                    <img 
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop" 
                        alt="A team collaborating in a modern office" 
                        className="rounded-lg shadow-xl w-full h-full object-cover" 
                    />
                </div>
            </div>
        </div>
    </div>
);


const DivisionsSection: React.FC = () => (
    <div className="py-16 lg:py-24 bg-smart-secondary dark:bg-gray-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center animate-fade-in-up opacity-0">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">Our Core Divisions</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">Two paths to success, one mission for excellence.</p>
            </div>
            <div className="mt-12 flex flex-col md:flex-row gap-8">
                <div className="bg-white dark:bg-gray-700 rounded-lg shadow-xl p-8 text-center transform transition-transform hover:-translate-y-2 animate-fade-in-up opacity-0 flex flex-col flex-1" style={{ animationDelay: '0.2s' }}>
                    <div className="flex-grow flex flex-col justify-center items-center">
                        <div className="text-smart-blue dark:text-blue-400 transition-transform duration-300 group-hover:scale-110">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        </div>
                        <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">Smarttech</h3>
                        <p className="mt-2 text-base text-gray-500 dark:text-gray-400">We offer a variety of hands-on tech courses to help you stay ahead in the digital world. Our programs combine practical projects, mentorship, and certification.</p>
                        <Tooltip text="Discover our tech courses">
                            <Link to="/academy" className="mt-6 inline-block bg-smart-blue text-white font-bold py-2 px-6 rounded-full hover:bg-smart-blue-dark transition-all duration-300 transform hover:scale-105">Learn More</Link>
                        </Tooltip>
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-700 rounded-lg shadow-xl p-8 text-center transform transition-transform hover:-translate-y-2 animate-fade-in-up opacity-0 flex flex-col flex-1" style={{ animationDelay: '0.4s' }}>
                    <div className="flex-grow flex flex-col justify-center items-center">
                        <div className="text-smart-blue dark:text-blue-400 transition-transform duration-300 group-hover:scale-110">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                        </div>
                        <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">SmartPrint</h3>
                        <p className="mt-2 text-base text-gray-500 dark:text-gray-400">We produce premium-quality prints that make your business look professional and memorable.</p>
                         <Tooltip text="See our printing services">
                            <Link to="/printing" className="mt-6 inline-block bg-smart-blue text-white font-bold py-2 px-6 rounded-full hover:bg-smart-blue-dark transition-all duration-300 transform hover:scale-105">Get a Quote</Link>
                        </Tooltip>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const TestimonialsSection: React.FC = () => {
    const [current, setCurrent] = useState(0);

    const nextTestimonial = () => setCurrent(current === TESTIMONIALS.length - 1 ? 0 : current + 1);
    const prevTestimonial = () => setCurrent(current === 0 ? TESTIMONIALS.length - 1 : current - 1);

    return (
      <div className="py-16 lg:py-24 bg-smart-blue text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold sm:text-4xl animate-fade-in-up opacity-0">What Our Clients Say</h2>
            <div className="mt-8">
                 <div className="relative min-h-[20rem] flex items-center justify-center">
                    {TESTIMONIALS.map((testimonial: Testimonial, index: number) => (
                        <div key={testimonial.id} className={`absolute transition-opacity duration-500 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'}`}>
                            <div className="max-w-3xl mx-auto">
                                <img className="w-24 h-24 rounded-full mx-auto shadow-lg" src={testimonial.imageUrl} alt={testimonial.name} />
                                <blockquote className="mt-6">
                                    <p className="text-xl italic text-blue-100">"{testimonial.quote}"</p>
                                    <footer className="mt-4">
                                        <p className="font-bold">{testimonial.name}</p>
                                        <p className="text-blue-200">{testimonial.role}</p>
                                    </footer>
                                </blockquote>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-center items-center mt-8 space-x-4">
                    <Tooltip text="Previous testimonial">
                        <button onClick={prevTestimonial} className="inline-flex items-center justify-center px-5 py-2 border border-transparent text-base font-medium rounded-full text-blue-100 bg-white/10 hover:bg-white/20 transition-colors transform hover:scale-105" aria-label="Previous testimonial">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                            Prev
                        </button>
                    </Tooltip>
                    <Tooltip text="Next testimonial">
                        <button onClick={nextTestimonial} className="inline-flex items-center justify-center px-5 py-2 border border-transparent text-base font-medium rounded-full text-blue-100 bg-white/10 hover:bg-white/20 transition-colors transform hover:scale-105" aria-label="Next testimonial">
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

const HomePage: React.FC = () => {
    return (
        <>
            <HeroSection />
            <AboutPreviewSection />
            <DivisionsSection />
            <TestimonialsSection />
        </>
    );
};

export default HomePage;
