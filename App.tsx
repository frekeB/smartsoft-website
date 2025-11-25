
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import BackButton from './components/BackButton';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademyPage from './pages/AcademyPage';
import PrintingPage from './pages/PrintingPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import AIToolsPage from './pages/AIToolsPage';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { AuthProvider } from './contexts/AuthContext';
import { ModalProvider } from './contexts/ModalContext';
import { DataProvider } from './contexts/DataContext';
import CertificateVerifier from './components/CertificateVerifier';
import WhatsAppWidget from './components/WhatsAppWidget';
import AuthWidget from './components/AuthWidget';
import AuthModal from './components/AuthModal';
import PageBackground from './components/PageBackground';
import GlobalSearchBar from './components/GlobalSearchBar';

// Admin Imports
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCourses from './pages/admin/AdminCourses';
import AdminOrders from './pages/admin/AdminOrders';
import AdminUsers from './pages/admin/AdminUsers';
import AdminServices from './pages/admin/AdminServices';
import AdminContent from './pages/admin/AdminContent';


const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const PageShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const noBackButtonRoutes = ['/'];
  
  const getPageTheme = (pathname: string): string => {
      const path = pathname.startsWith('/') ? pathname.substring(1) : pathname;
      if (path === '') return 'home';
      if (path.startsWith('academy')) return 'academy';
      if (path.startsWith('printing')) return 'printing';
      if (path.startsWith('about')) return 'about';
      if (path.startsWith('contact')) return 'contact';
      if (path.startsWith('blog')) return 'blog';
      return 'default';
  };

  const theme = getPageTheme(location.pathname);

  return (
    <div className="relative flex flex-col min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans overflow-x-hidden">
      <PageBackground theme={theme} />
      <Header />
      {/* Show global search on all pages except home and admin */}
      {location.pathname !== '/' && !location.pathname.startsWith('/admin') && <GlobalSearchBar />}
      <main className="flex-grow">
        {!noBackButtonRoutes.includes(location.pathname) && !location.pathname.startsWith('/admin') && <BackButton />}
        {children}
      </main>
      <Footer />
      <ScrollToTopButton />
      <WhatsAppWidget />
      <CertificateVerifier />
      <AuthWidget />
      <AuthModal />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <CurrencyProvider>
          <ModalProvider>
            <HashRouter>
              <ScrollToTop />
              <Routes>
                 {/* Admin Routes - Separate Shell */}
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="courses" element={<AdminCourses />} />
                    <Route path="orders" element={<AdminOrders />} />
                    <Route path="users" element={<AdminUsers />} />
                    <Route path="services" element={<AdminServices />} />
                    <Route path="content" element={<AdminContent />} />
                </Route>

                {/* Public Routes */}
                <Route path="/*" element={
                  <PageShell>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/academy" element={<AcademyPage />} />
                      <Route path="/printing" element={<PrintingPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="/blog" element={<BlogPage />} />
                      <Route path="/ai-tools" element={<AIToolsPage />} />
                    </Routes>
                  </PageShell>
                } />
              </Routes>
            </HashRouter>
          </ModalProvider>
        </CurrencyProvider>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;
