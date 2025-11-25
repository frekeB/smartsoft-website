import React, { createContext, useState, useContext, ReactNode } from 'react';

export interface Currency {
  code: 'USD' | 'NGN' | 'EUR' | 'GBP';
  symbol: '$' | '₦' | '€' | '£';
  name: string;
}

const currencies: Currency[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
];

const exchangeRates = {
  USD: 1,
  NGN: 1500,
  EUR: 0.92,
  GBP: 0.79,
};

interface CurrencyContextType {
  selectedCurrency: Currency;
  changeCurrency: (code: Currency['code']) => void;
  formatCurrency: (amountInUsd: number) => string;
  currencies: Currency[];
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currencies[1]); // Default to NGN

  const changeCurrency = (code: Currency['code']) => {
    const newCurrency = currencies.find(c => c.code === code);
    if (newCurrency) {
      setSelectedCurrency(newCurrency);
    }
  };

  const formatCurrency = (amountInUsd: number): string => {
    const rate = exchangeRates[selectedCurrency.code];
    const convertedAmount = amountInUsd * rate;
    
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: selectedCurrency.code,
    }).format(convertedAmount);
  };

  const value = { selectedCurrency, changeCurrency, formatCurrency, currencies };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};