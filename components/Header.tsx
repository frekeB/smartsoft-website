import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import UserMenu from './UserMenu';
import Logo from './Logo';
import SettingsMenu from './SettingsMenu';

const NavLinks: React.FC<{ onLinkClick?: () => void }> = ({ onLinkClick }) => {
    // Base styles for mobile
    const linkStyle = "block px-4 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors";
    const activeLinkStyle = "bg-smart-blue text-white dark:bg-blue-400 dark:text-smart-blue-dark";

    // Specific styles for desktop
    const desktopLinkStyle = "px-4 py-2 rounded-md text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors whitespace-nowrap";
    const desktopActiveLinkStyle = "bg-smart-blue text-white dark:bg-blue-400 dark:text-smart-blue-dark";

    const commonProps = (isActive: boolean, isDesktop: boolean) => ({
        className: `${isDesktop ? desktopLinkStyle : linkStyle} ${isActive ? (isDesktop ? desktopActiveLinkStyle : activeLinkStyle) : ''}`
    });

    return (
        <>
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-baseline space-x-2 h-12 items-center">
                 <NavLink to="/" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, true).className} end>Home</NavLink>
                 <NavLink to="/about" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, true).className}>About Us</NavLink>
                 <NavLink to="/academy" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, true).className}>Smarttech</NavLink>
                 <NavLink to="/printing" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, true).className}>SmartPrint</NavLink>
                 <NavLink to="/blog" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, true).className}>Articles</NavLink>
                 <NavLink to="/contact" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, true).className}>Contact</NavLink>
            </nav>
            {/* Mobile Nav */}
            <nav className="flex flex-col space-y-1 md:hidden">
                <NavLink to="/" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, false).className} end>Home</NavLink>
                <NavLink to="/about" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, false).className}>About Us</NavLink>
                <NavLink to="/academy" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, false).className}>Smarttech</NavLink>
                <NavLink to="/printing" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, false).className}>SmartPrint</NavLink>
                <NavLink to="/blog" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, false).className}>Articles</NavLink>
                <NavLink to="/contact" onClick={onLinkClick} className={({ isActive }) => commonProps(isActive, false).className}>Contact</NavLink>
            </nav>
        </>
    );
};


const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { currentUser } = useAuth();

    return (
        <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Left Group: Logo and Desktop Nav */}
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                             <Logo textClassName="text-gray-900 dark:text-white text-xl" />
                        </div>
                        <div className="hidden md:block ml-10">
                            <NavLinks />
                        </div>
                    </div>

                    {/* Right Group: Desktop Utilities and Mobile Hamburger */}
                    <div className="flex items-center">
                        {/* Desktop Utilities */}
                        <div className="hidden md:flex items-center space-x-2">
                            <SettingsMenu direction="down" />
                            {currentUser && <UserMenu user={currentUser} />}
                        </div>

                        {/* Mobile Hamburger */}
                        <div className="flex md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                type="button"
                                className="bg-white dark:bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-smart-blue"
                                aria-controls="mobile-menu"
                                aria-expanded="false"
                            >
                                <span className="sr-only">Open main menu</span>
                                {!isOpen ? (
                                    <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                ) : (
                                    <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-gray-800" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <NavLinks onLinkClick={() => setIsOpen(false)} />
                    </div>
                     <div className="px-4 pt-3 pb-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                         <div className="flex items-center">
                            <SettingsMenu direction="up" />
                         </div>
                        <div>
                            {currentUser && <UserMenu user={currentUser} />}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
