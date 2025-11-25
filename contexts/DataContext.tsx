
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { COURSES, PRINTING_SERVICES, ARTICLES, BANNERS } from '../constants';
import { Course, PrintingService, Article, Order, User, Banner } from '../types';

interface DataContextType {
  courses: Course[];
  printingServices: PrintingService[];
  articles: Article[];
  orders: Order[];
  users: User[];
  banners: Banner[];
  
  // Courses
  addCourse: (course: Course) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (id: number) => void;
  
  // Services
  addService: (service: PrintingService) => void;
  updateService: (service: PrintingService) => void;
  deleteService: (id: number) => void;

  // Orders
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  
  // Articles
  addArticle: (article: Article) => void;
  deleteArticle: (id: number) => void;

  // Users
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;

  // Banners
  addBanner: (banner: Banner) => void;
  updateBanner: (banner: Banner) => void;
  deleteBanner: (id: number) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [printingServices, setPrintingServices] = useState<PrintingService[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);

  useEffect(() => {
    // Initialize from LocalStorage or Constants
    const storedCourses = localStorage.getItem('smartsoft-courses');
    setCourses(storedCourses ? JSON.parse(storedCourses) : COURSES);

    const storedServices = localStorage.getItem('smartsoft-services');
    setPrintingServices(storedServices ? JSON.parse(storedServices) : PRINTING_SERVICES);

    const storedArticles = localStorage.getItem('smartsoft-articles');
    setArticles(storedArticles ? JSON.parse(storedArticles) : ARTICLES);

    const storedOrders = localStorage.getItem('smartsoft-orders');
    setOrders(storedOrders ? JSON.parse(storedOrders) : []);

    const storedUsers = localStorage.getItem('smartsoft-users-db');
    setUsers(storedUsers ? JSON.parse(storedUsers) : []);

    const storedBanners = localStorage.getItem('smartsoft-banners');
    setBanners(storedBanners ? JSON.parse(storedBanners) : BANNERS);
  }, []);

  // Persistence Effects
  useEffect(() => {
    if (courses.length > 0) localStorage.setItem('smartsoft-courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    if (orders.length > 0) localStorage.setItem('smartsoft-orders', JSON.stringify(orders));
  }, [orders]);
  
  useEffect(() => {
      if (articles.length > 0) localStorage.setItem('smartsoft-articles', JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
      if (printingServices.length > 0) localStorage.setItem('smartsoft-services', JSON.stringify(printingServices));
  }, [printingServices]);
  
  useEffect(() => {
      if (users.length > 0) localStorage.setItem('smartsoft-users-db', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
      if (banners.length > 0) localStorage.setItem('smartsoft-banners', JSON.stringify(banners));
  }, [banners]);

  // --- Course Actions ---
  const addCourse = (course: Course) => {
    setCourses(prev => [...prev, course]);
  };

  const updateCourse = (updatedCourse: Course) => {
    setCourses(prev => prev.map(c => c.id === updatedCourse.id ? updatedCourse : c));
  };

  const deleteCourse = (id: number) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  // --- Service Actions ---
  const addService = (service: PrintingService) => {
    setPrintingServices(prev => [...prev, service]);
  };

  const updateService = (updatedService: PrintingService) => {
    setPrintingServices(prev => prev.map(s => s.id === updatedService.id ? updatedService : s));
  };

  const deleteService = (id: number) => {
    setPrintingServices(prev => prev.filter(s => s.id !== id));
  };

  // --- Order Actions ---
  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  // --- Article Actions ---
  const addArticle = (article: Article) => {
      setArticles(prev => [article, ...prev]);
  };

  const deleteArticle = (id: number) => {
      setArticles(prev => prev.filter(a => a.id !== id));
  };

  // --- User Actions ---
  const addUser = (user: User) => {
      setUsers(prev => [...prev, user]);
  };

  const updateUser = (updatedUser: User) => {
      setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const deleteUser = (id: string) => {
      setUsers(prev => prev.filter(u => u.id !== id));
  };

  // --- Banner Actions ---
  const addBanner = (banner: Banner) => {
      setBanners(prev => [...prev, banner]);
  };

  const updateBanner = (updatedBanner: Banner) => {
      setBanners(prev => prev.map(b => b.id === updatedBanner.id ? updatedBanner : b));
  };

  const deleteBanner = (id: number) => {
      setBanners(prev => prev.filter(b => b.id !== id));
  };

  const value = {
    courses,
    printingServices,
    articles,
    orders,
    users,
    banners,
    addCourse,
    updateCourse,
    deleteCourse,
    addService,
    updateService,
    deleteService,
    addOrder,
    updateOrderStatus,
    addArticle,
    deleteArticle,
    addUser,
    updateUser,
    deleteUser,
    addBanner,
    updateBanner,
    deleteBanner
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
