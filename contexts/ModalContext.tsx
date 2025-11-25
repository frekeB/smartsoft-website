import React, { createContext, useState, useContext, ReactNode } from 'react';

type AuthView = 'login' | 'signup';

interface ModalContextType {
  isAuthModalOpen: boolean;
  openAuthModal: (view?: AuthView) => void;
  closeAuthModal: () => void;
  defaultView: AuthView;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [defaultView, setDefaultView] = useState<AuthView>('login');

  const openAuthModal = (view: AuthView = 'login') => {
    setDefaultView(view);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const value = { isAuthModalOpen, openAuthModal, closeAuthModal, defaultView };

  return (
    <ModalContext.Provider value={value}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};