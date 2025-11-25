
import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import SettingsMenu from '../../components/SettingsMenu';
import Tooltip from '../../components/Tooltip';

const AdminLayout: React.FC = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    // Sidebar state: collapsed by default (pinned=false), expands on hover
    const [pinned, setPinned] = useState(false);
    const [hovered, setHovered] = useState(false);

    // Helper to determine effective state on desktop
    const isExpanded = pinned || hovered;

    if (!currentUser || currentUser.role !== 'Admin') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">You do not have permission to view this page.</p>
                    <button onClick={() => navigate('/')} className="mt-4 bg-smart-blue text-white px-4 py-2 rounded hover:bg-smart-blue-dark">Go Home</button>
                </div>
            </div>
        );
    }

    const navItems = [
        { path: '/admin', label: 'Dashboard', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg> },
        { path: '/admin/users', label: 'Students & Clients', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg> },
        { path: '/admin/courses', label: 'Courses', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg> },
        { path: '/admin/services', label: 'Printing & Services', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg> },
        { path: '/admin/orders', label: 'Orders', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg> },
        { path: '/admin/content', label: 'Web Content', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/></svg> },
        { path: '/', label: 'Back to Site', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg> }
    ];

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 font-sans overflow-hidden">
            {/* Sidebar */}
            <aside 
                className={`
                    bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex-col flex-shrink-0 
                    fixed md:relative inset-y-0 left-0 z-30
                    transition-all duration-300 ease-in-out
                    ${isMobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'} 
                    md:${isExpanded ? 'w-64' : 'w-20'}
                `}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onDoubleClick={() => setPinned(!pinned)}
            >
                <div className={`h-16 flex items-center ${isExpanded ? 'px-6 justify-between' : 'justify-center'} border-b border-gray-200 dark:border-gray-700`}>
                   {/* Mobile Close Button (only visible on mobile) */}
                   <div className="flex items-center justify-between w-full md:w-auto">
                        {isExpanded ? (
                             <span className="font-bold text-lg text-smart-blue dark:text-blue-400 whitespace-nowrap transition-opacity duration-200">Smartsoft Admin</span>
                        ) : (
                             <span className="font-bold text-lg text-smart-blue dark:text-blue-400">SA</span>
                        )}
                        <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-gray-500">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                   </div>
                </div>
                
                <nav className="flex-1 px-2 py-6 space-y-2 overflow-y-auto flex flex-col overflow-x-hidden">
                    {navItems.map(item => (
                        <NavLink 
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={({ isActive }) => `
                                flex items-center px-4 py-3 rounded-md transition-all duration-200 whitespace-nowrap select-none
                                ${isActive ? 'bg-smart-blue text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}
                                ${!isExpanded ? 'justify-center' : ''}
                            `}
                            title={!isExpanded ? item.label : ''}
                        >
                            <span className={`${isExpanded ? 'mr-3' : ''} flex-shrink-0`}>{item.icon}</span>
                            <span className={`transition-all duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0 w-0 hidden'}`}>
                                {item.label}
                            </span>
                        </NavLink>
                    ))}
                     
                     <div className={`mt-auto pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center ${isExpanded ? 'justify-between px-6' : 'justify-center flex-col space-y-4'} pb-4`}>
                        <SettingsMenu direction="up" />
                        <Tooltip text="Sign Out">
                            <button onClick={() => logout()} className="p-2 rounded-full text-red-600 hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors" aria-label="Sign Out">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                            </button>
                        </Tooltip>
                    </div>
                </nav>
            </aside>
            
            {/* Mobile Overlay */}
            {isMobileMenuOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>}

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top Mobile Header */}
                <header className="md:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex justify-between items-center flex-shrink-0">
                    <button onClick={() => setIsMobileMenuOpen(true)} className="text-gray-600 dark:text-gray-300">
                         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                    </button>
                    <span className="font-bold text-smart-blue dark:text-blue-400">Dashboard</span>
                    <div className="w-6"></div> 
                </header>

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-6 transition-all duration-300">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
