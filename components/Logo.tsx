import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  textClassName?: string;
}

/**
 * A reusable logo component for Smartsoft Technologies.
 * Includes the SVG logo and the company name.
 * @param {string} textClassName - Optional Tailwind classes for the text to override defaults.
 */
export const Logo: React.FC<LogoProps> = ({ textClassName = 'text-white text-2xl' }) => (
    <Link to="/" className="flex items-center space-x-3 transition-transform duration-300 hover:scale-105">
        <svg className="h-8 w-auto" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="24" height="24" rx="4" fill="#001F54"/>
            <path d="M17.5 6H10C7.79086 6 6 7.79086 6 10V11" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6.5 18H14C16.2091 18 18 16.2091 18 14V13" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className={`self-center font-bold whitespace-nowrap ${textClassName}`}>
            Smartsoft Technologies
        </span>
    </Link>
);

export default Logo;
