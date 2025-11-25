import React from 'react';
import { Link } from 'react-router-dom';

const PageHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="bg-smart-secondary dark:bg-gray-800 py-16 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl animate-fade-in-up opacity-0">{title}</h1>
      <p className="mt-4 text-xl text-gray-500 dark:text-gray-400 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>{subtitle}</p>
    </div>
  </div>
);

const CompanyOverviewSection: React.FC = () => (
    <div className="py-16 lg:py-24 bg-white dark:bg-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in-up opacity-0">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Our Story</h2>
                <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Founded with a passion for technology and a commitment to quality, Smartsoft Technologies began as a small venture with a big vision: to bridge the gap between ambition and opportunity. We empower students with future-proof tech skills and help businesses make their mark with professional SmartPrint and branding. Our journey is one of continuous innovation and unwavering dedication to our clients' success.</p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="A diverse team collaborating on a project with a whiteboard" className="w-full h-full object-cover" />
            </div>
        </div>
    </div>
);

const MissionVisionSection: React.FC = () => (
    <div className="py-16 lg:py-24 bg-smart-secondary dark:bg-gray-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg animate-fade-in-up opacity-0 transform transition-transform hover:-translate-y-2">
                <h3 className="text-2xl font-bold text-smart-blue dark:text-blue-400">Our Mission</h3>
                <p className="mt-4 text-gray-600 dark:text-gray-300">To deliver transformative educational experiences and exceptional printing services that enable our clients to achieve their personal and professional goals.</p>
            </div>
            <div className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-lg animate-fade-in-up opacity-0 transform transition-transform hover:-translate-y-2" style={{ animationDelay: '0.2s' }}>
                <h3 className="text-2xl font-bold text-smart-blue dark:text-blue-400">Our Vision</h3>
                <p className="mt-4 text-gray-600 dark:text-gray-300">To be the leading hub for technological empowerment and creative branding solutions in our community and beyond, known for our integrity, quality, and innovation.</p>
            </div>
        </div>
    </div>
);

const CoreValuesSection: React.FC = () => {
    const values = [
        { name: 'Innovation', icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>, description: 'We embrace creativity and constantly seek better ways to serve our clients and students.' },
        { name: 'Quality', icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>, description: 'Excellence is non-negotiable. We are committed to the highest standards in everything we do.' },
        { name: 'Integrity', icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>, description: 'We operate with honesty and transparency, building lasting relationships based on trust.' },
        { name: 'Community', icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>, description: 'We are dedicated to uplifting our community by providing skills and services that foster growth.' },
    ];
    return (
        <div className="py-16 lg:py-24 bg-white dark:bg-gray-900 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center animate-fade-in-up opacity-0">
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">Our Core Values</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">The principles that guide our work and our relationships.</p>
                </div>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {values.map((value, index) => (
                        <div key={value.name} className="text-center animate-fade-in-up opacity-0" style={{ animationDelay: `${0.2 + index * 0.1}s` }}>
                            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-smart-secondary dark:bg-gray-800 mx-auto text-smart-blue dark:text-blue-400 transition-transform duration-300 transform hover:scale-110">
                                {value.icon}
                            </div>
                            <h4 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">{value.name}</h4>
                            <p className="mt-2 text-base text-gray-500 dark:text-gray-400">{value.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const CallToActionBanner: React.FC = () => (
    <div className="bg-smart-secondary dark:bg-gray-800 overflow-hidden">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl animate-fade-in-up opacity-0">
                <span className="block">Ready to start your journey?</span>
                <span className="block text-smart-blue dark:text-blue-400">Connect with us today.</span>
            </h2>
            <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                <div className="inline-flex rounded-md shadow">
                    <Link to="/contact" className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-smart-blue hover:bg-smart-blue-dark transition-all duration-300 transform hover:scale-105">
                        Get in Touch
                    </Link>
                </div>
                <div className="ml-3 inline-flex rounded-md shadow">
                    <Link to="/academy" className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-smart-blue bg-white hover:bg-gray-50 dark:bg-gray-200 dark:text-smart-blue-dark dark:hover:bg-gray-300 transition-all duration-300 transform hover:scale-105">
                        View Courses
                    </Link>
                </div>
            </div>
        </div>
    </div>
);


const AboutPage: React.FC = () => {
  return (
    <>
      <PageHeader title="About Smartsoft Technologies" subtitle="Pioneering digital education and premium printing solutions." />
      <CompanyOverviewSection />
      <MissionVisionSection />
      <CoreValuesSection />
      <CallToActionBanner />
    </>
  );
};

export default AboutPage;