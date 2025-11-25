import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useModal } from '../contexts/ModalContext';
import Tooltip from './Tooltip';

const AuthWidget: React.FC = () => {
    const { currentUser } = useAuth();
    const { openAuthModal } = useModal();
    const location = useLocation();

    // Hide if user is logged in
    if (currentUser) {
        return null;
    }

    return (
        <div className="fixed bottom-20 right-5 z-40 flex flex-col items-end space-y-3">
             <Tooltip text="Create a new account">
                <button
                    onClick={() => openAuthModal('signup')}
                    className="flex items-center justify-center px-4 py-2 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 transform hover:scale-110 animate-fade-in-up opacity-0"
                    style={{ animationDelay: '0.2s' }}
                >
                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
                    <span>Sign Up</span>
                </button>
            </Tooltip>
            <Tooltip text="Sign in to your account">
                 <button
                    onClick={() => openAuthModal('login')}
                    className="flex items-center justify-center px-4 py-2 bg-smart-blue text-white rounded-full shadow-lg hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue transition-all duration-300 transform hover:scale-110 animate-fade-in-up opacity-0"
                    style={{ animationDelay: '0s' }}
                >
                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path></svg>
                    <span>Sign In</span>
                </button>
            </Tooltip>
        </div>
    );
};

export default AuthWidget;