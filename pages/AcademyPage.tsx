
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useData } from '../contexts/DataContext'; // Use DataContext
import { Course } from '../types';
import Tooltip from '../components/Tooltip';
import CategoryFilterSidebar from '../components/CategoryFilterSidebar';
import { useAuth } from '../contexts/AuthContext';
import { useModal } from '../contexts/ModalContext';
import { useCurrency } from '../contexts/CurrencyContext';

const HeaderBanner: React.FC = () => {
  const { banners } = useData();
  const banner = banners.find(b => b.page === 'academy') || {
      title: 'Smarttech',
      subtitle: 'Empowering the Next Generation of Tech-Driven Professionals.',
      imageUrl: 'https://picsum.photos/seed/academybanner/1920/1080'
  };

  return (
    <div className="relative bg-cover bg-center py-24 overflow-hidden" style={{ backgroundImage: `url('${banner.imageUrl}')` }}>
        <div className="absolute inset-0 bg-smart-blue bg-opacity-70"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold animate-fade-in-up opacity-0">{banner.title}</h1>
        <p className="mt-4 text-xl text-blue-100 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>{banner.subtitle}</p>
        </div>
    </div>
  );
};

const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
    const { currentUser } = useAuth();
    const { openAuthModal } = useModal();
    const { formatCurrency } = useCurrency();

    const handleEnrollClick = () => {
        if (!currentUser) {
            openAuthModal('signup');
        } else {
            alert(`Welcome, ${currentUser.name}! You are now enrolled in ${course.title}. (Feature coming soon!)`);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 h-full">
            <img src={course.imageUrl} alt={course.title} className="w-full h-48 object-cover"/>
            <div className="p-6 flex flex-col flex-grow">
                <span className="text-sm font-semibold text-smart-blue dark:text-blue-400">{course.category}</span>
                <h3 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">{course.title}</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300 flex-grow">{course.description}</p>
                <div className="mt-4">
                    <p className="text-2xl font-extrabold text-smart-blue dark:text-blue-300">{formatCurrency(course.price)}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600 flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                    <span>Duration: <strong>{course.duration}</strong></span>
                    <span>Mode: <strong>{course.mode}</strong></span>
                </div>
                <Tooltip text={currentUser ? `Enroll in ${course.title}` : `Sign up to enroll in ${course.title}`}>
                    <button onClick={handleEnrollClick} className="mt-6 w-full bg-smart-blue text-white font-bold py-2 px-4 rounded-full hover:bg-smart-blue-dark transition-all duration-300 transform hover:scale-105">
                        {currentUser ? 'Enroll Now' : 'Learn More'}
                    </button>
                </Tooltip>
            </div>
        </div>
    );
};

const CourseList: React.FC<{ courses: Course[] }> = ({ courses }) => {
    return (
        <main className="flex-1">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8 animate-fade-in-up">Our Courses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {courses.length > 0 ? (
                    courses.map((course, index) => (
                        <div key={course.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s`}}>
                            <CourseCard course={course} />
                        </div>
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-500 dark:text-gray-400 py-16">No courses found matching your criteria.</p>
                )}
            </div>
        </main>
    );
};

const KeyFeaturesSection: React.FC = () => {
    const features = [
        { name: 'Hands-on Training', icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z"></path></svg> },
        { name: 'Certification', icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg> },
        { name: 'Online & Onsite', icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m0 18a9 9 0 009-9m-9 9a9 9 0 00-9-9"></path></svg> },
        { name: 'Flexible Schedule', icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> },
    ];
    return (
        <div className="bg-smart-secondary dark:bg-gray-900 py-16 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {features.map((feature, index) => (
                    <div key={feature.name} className="flex flex-col items-center animate-fade-in-up opacity-0" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="text-smart-blue dark:text-blue-400 transition-transform duration-300 transform hover:scale-110">{feature.icon}</div>
                        <h4 className="mt-2 font-semibold text-gray-700 dark:text-gray-300">{feature.name}</h4>
                    </div>
                ))}
            </div>
        </div>
    );
};

const EnrollmentCTASection: React.FC = () => {
    const { openAuthModal } = useModal();

    return (
        <div className="py-16 lg:py-24 bg-white dark:bg-gray-900 overflow-hidden">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="animate-fade-in-up opacity-0">
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Enroll Today</h2>
                    <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Take the next step in your career. Create an account to begin your learning journey with us.</p>
                </div>
                <div className="mt-8 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                    <Tooltip text="Create an account to start enrolling">
                        <button 
                            onClick={() => openAuthModal('signup')}
                            className="w-full max-w-sm mx-auto flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-smart-blue hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue transition-all duration-300 transform hover:scale-105"
                        >
                            Create an Account to Enroll
                        </button>
                    </Tooltip>
                </div>
            </div>
        </div>
    );
};


const AcademyPage: React.FC = () => {
    const { courses } = useData(); // Fetch from Context
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const query = params.get('q');
        if (query) {
            setSearchTerm(query);
        }
    }, [location.search]);

    const courseCategories = ['All', ...new Set(courses.map(course => course.category))];

    const filteredCourses = courses.filter(course => {
        const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.category.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div>
            <HeaderBanner />
            <KeyFeaturesSection />
            
            <div className="py-16 lg:py-24 bg-white dark:bg-gray-800 overflow-hidden">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8 lg:gap-12">
                     <CategoryFilterSidebar
                        title="Filter Courses"
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        categories={courseCategories}
                        activeCategory={activeCategory}
                        setActiveCategory={setActiveCategory}
                    />
                    <CourseList courses={filteredCourses} />
                </div>
            </div>

            <EnrollmentCTASection />
        </div>
    );
};

export default AcademyPage;
