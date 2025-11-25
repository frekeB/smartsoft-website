import React, { useState, FormEvent, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const GlobalSearchBar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    const params = new URLSearchParams(location.search);
    const initialQuery = params.get('q') || '';

    const [query, setQuery] = useState(initialQuery);
    const [searchType, setSearchType] = useState(location.pathname.includes('/printing') ? 'printing' : 'courses');

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const q = params.get('q');
        setQuery(q || '');

        if (location.pathname.includes('/printing')) {
            setSearchType('printing');
        } else if (location.pathname.includes('/academy')) {
            setSearchType('courses');
        }
    }, [location.pathname, location.search]);

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        const targetPath = searchType === 'courses' ? '/academy' : '/printing';
        navigate(`${targetPath}?q=${encodeURIComponent(query)}`);
    };
    
    if (location.pathname === '/') {
        return null;
    }

    return (
        <div className="bg-smart-secondary dark:bg-gray-800 py-4 shadow-inner border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-2 bg-white dark:bg-gray-700 p-2 rounded-full shadow-md">
                    <div className="flex-shrink-0 relative">
                        <select
                            value={searchType}
                            onChange={(e) => setSearchType(e.target.value)}
                            className="bg-transparent text-gray-700 dark:text-gray-300 font-semibold py-2 pl-4 pr-10 border-r border-gray-200 dark:border-gray-600 focus:outline-none appearance-none"
                            aria-label="Search category"
                        >
                            <option value="courses">Courses</option>
                            <option value="printing">Printing</option>
                        </select>
                         <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center px-2 text-gray-500 dark:text-gray-400">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                            </svg>
                        </div>
                    </div>
                    <div className="relative flex-grow w-full">
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={searchType === 'courses' ? 'Search courses like "Web Development"' : 'Search printing like "Business Cards"'}
                            className="w-full bg-transparent py-2 px-4 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none"
                            aria-label="Search input"
                        />
                    </div>
                    <div className="flex-shrink-0 w-full sm:w-auto">
                        <button
                            type="submit"
                            className="w-full sm:w-auto bg-smart-blue text-white font-bold py-2 px-6 rounded-full hover:bg-smart-blue-dark transition-colors duration-300 flex items-center justify-center"
                            aria-label="Submit search"
                        >
                             <svg className="w-5 h-5 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            <span className="hidden sm:inline">Search</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default GlobalSearchBar;
