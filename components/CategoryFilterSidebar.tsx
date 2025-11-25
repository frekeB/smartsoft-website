import React from 'react';

interface CategoryFilterSidebarProps {
    title: string;
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    categories: string[];
    activeCategory: string;
    setActiveCategory: (category: string) => void;
}

const CategoryFilterSidebar: React.FC<CategoryFilterSidebarProps> = ({
    title,
    searchTerm,
    setSearchTerm,
    categories,
    activeCategory,
    setActiveCategory,
}) => {
    return (
        <aside className="w-full md:w-64 lg:w-72 flex-shrink-0 animate-fade-in-up">
            <div className="sticky top-36 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{title}</h3>
                
                {/* Search Input */}
                <div className="relative mb-6">
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-full shadow-sm focus:ring-smart-blue focus:border-smart-blue dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </span>
                </div>

                {/* Category List */}
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">Categories</h4>
                <ul className="space-y-2">
                    {categories.map(category => (
                        <li key={category}>
                            <button
                                onClick={() => setActiveCategory(category)}
                                className={`w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                                    activeCategory === category
                                        ? 'bg-smart-blue text-white shadow'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                            >
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
};

export default CategoryFilterSidebar;
