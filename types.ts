
export interface Course {
  id: number;
  title: string;
  category: string;
  description: string;
  duration: string;
  imageUrl: string;
  mode: 'Online' | 'Onsite' | 'Both';
  price: number;
}

export interface PrintingService {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  images?: string[]; // Array to store up to 4 images
  basePrice: number;
  pricePerUnit?: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  imageUrl: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  description: string;
  date: string;
  author: string;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  serviceTitle: string;
  quantity: number;
  totalCost: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
  date: string;
  deliveryMethod: 'Pickup' | 'Delivery';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Student' | 'Client' | 'Admin';
  phone?: string;
  interests?: string;
  companyName?: string;
  joinedDate: string;
  password?: string; // Only used for auth checks, typically handled securely
}

export interface Banner {
  id: number;
  page: 'home' | 'academy' | 'printing' | 'ai-tools' | 'about' | 'contact' | 'blog';
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText?: string;
  ctaLink?: string;
}