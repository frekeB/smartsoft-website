
import React, { useState, useEffect, useRef } from 'react';
import Tooltip from './Tooltip';
import CurrencySwitcher from './CurrencySwitcher';

interface SettingsMenuProps {
    direction?: 'up' | 'down';
    customClass?: string;
}

const SettingsMenu: React.FC<SettingsMenuProps> = ({ direction = 'down', customClass = '' }) => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const menuRef = useRef<HTMLDivElement>(null);

    // Theme logic
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsSettingsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Dropdown positioning classes
    const dropdownClasses = direction === 'up' 
        ? "bottom-full mb-2 left-0 origin-bottom-left"
        : "top-full mt-2 right-0 origin-top-right";

    return (
        <div className={`relative ${customClass}`} ref={menuRef}>
            <Tooltip text="Settings">
                <button
                    onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                    type="button"
                    className="p-2 rounded-full transition-colors text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    aria-label="Open settings"
                    aria-haspopup="true"
                    aria-expanded={isSettingsOpen}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </button>
            </Tooltip>
            {isSettingsOpen && (
                <div className={`absolute ${dropdownClasses} w-40 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-50`}>
                    <div className="p-4 space-y-4 flex flex-col items-center" role="none">
                        <div className="flex justify-center items-center w-full">
                             <Tooltip text={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}>
                                <button
                                    onClick={toggleTheme}
                                    type="button"
                                    className={`p-2 rounded-full transition-colors text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700`}
                                    aria-label="Toggle theme"
                                >
                                    {theme === 'light' ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                        </svg>
                                    )}
                                </button>
                            </Tooltip>
                        </div>
                        <div className="border-t border-gray-200 dark:border-gray-700 w-full"></div>
                        <div className="flex justify-center items-center w-full">
                            <CurrencySwitcher />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SettingsMenu;
