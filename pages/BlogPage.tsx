import React from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { Article } from '../types';

const BlogPage: React.FC = () => {
    const { articles } = useData();

    return (
        <div>
            {/* Header */}
            <div className="bg-smart-secondary dark:bg-gray-800 py-16 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl animate-fade-in-up opacity-0">Articles & Insights</h1>
                    <p className="mt-4 text-xl text-gray-500 dark:text-gray-400 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                        Stay up to date with the latest trends in technology, design, and printing.
                    </p>
                </div>
            </div>

            {/* Articles Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article: Article, index: number) => (
                        <div key={article.id} className="flex flex-col rounded-lg shadow-xl overflow-hidden animate-fade-in-up opacity-0 transform transition-transform hover:-translate-y-2" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="flex-1 bg-white dark:bg-gray-800 p-6 flex flex-col justify-between">
                                <div className="flex-1 group">
                                    <p className="text-sm font-medium text-smart-blue dark:text-blue-400">
                                        <time dateTime={article.date}>{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                                    </p>
                                    <Link to={`/blog`} className="block mt-2">
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-smart-blue dark:group-hover:text-blue-400 transition-colors">{article.title}</p>
                                        <p className="mt-3 text-base text-gray-500 dark:text-gray-400">{article.description}</p>
                                    </Link>
                                </div>
                                <div className="mt-6 flex items-center">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{article.author}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 bg-smart-secondary dark:bg-gray-700">
                                <Link to={`/blog`} className="text-smart-blue dark:text-blue-400 font-semibold hover:underline">
                                    Read More &rarr;
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogPage;
