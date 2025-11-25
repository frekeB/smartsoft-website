import React from 'react';
import { useCurrency } from '../contexts/CurrencyContext';

const CurrencySwitcher: React.FC = () => {
    const { selectedCurrency, changeCurrency, currencies } = useCurrency();

    return (
        <div className="relative">
            <select
                value={selectedCurrency.code}
                onChange={(e) => changeCurrency(e.target.value as any)}
                className="appearance-none bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800 text-sm font-medium py-2 pl-3 pr-8 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue cursor-pointer transition-colors"
                aria-label="Select currency"
            >
                {currencies.map(currency => (
                    <option key={currency.code} value={currency.code}>
                        {currency.code}
                    </option>
                ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500 dark:text-gray-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
            </div>
        </div>
    );
};

export default CurrencySwitcher;