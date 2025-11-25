import React from 'react';
import { useNavigate } from 'react-router-dom';
import Tooltip from './Tooltip';

const BackButton: React.FC = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    // Check if there is a previous page in the session history stack.
    // react-router-dom manages an index `idx` in the history state.
    // If idx > 0, it means we can safely go back.
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      // Otherwise, we are at the beginning of the history stack, so we navigate
      // to the homepage as a sensible fallback. This is useful when the user
      // opens a page in a new tab.
      navigate('/');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
       <Tooltip text="Go to previous page">
            <button
                onClick={handleBackClick}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-smart-blue hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue transition-all duration-300 transform hover:scale-105 dark:bg-gray-700 dark:hover:bg-gray-600"
                aria-label="Go back"
            >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                </svg>
                Back
            </button>
       </Tooltip>
    </div>
  );
};

export default BackButton;
