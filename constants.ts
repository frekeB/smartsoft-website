
import { Course, PrintingService, Testimonial, PortfolioItem, Article, Banner } from './types';

export const COURSES: Course[] = [
  { id: 1, title: 'Graphic Design Mastery', category: 'Design', description: 'Unlock your creative potential and master the art of visual communication with industry-standard tools.', duration: '8 Weeks', imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 350 },
  { id: 2, title: 'Frontend Web Development', category: 'Development', description: 'Build stunning, responsive websites from scratch with HTML, CSS, JavaScript, and modern frameworks.', duration: '12 Weeks', imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 550 },
  { id: 3, title: 'UI/UX Design Fundamentals', category: 'Design', description: 'Learn the principles of user-centric design to create intuitive and beautiful digital experiences.', duration: '6 Weeks', imageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=600&auto=format&fit=crop', mode: 'Online', price: 250 },
  { id: 4, title: 'Data Analysis with Python', category: 'Data', description: 'Turn raw data into actionable insights using the power of Python, Pandas, and Matplotlib.', duration: '10 Weeks', imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop', mode: 'Online', price: 450 },
  { id: 5, title: 'Digital Marketing & SEO', category: 'Marketing', description: 'Master online marketing strategies and boost visibility with advanced SEO techniques.', duration: '8 Weeks', imageUrl: 'https://storage.googleapis.com/aistudio-hosting/workspace-assets/114e9f9c-72e7-44f2-98e3-085e51c8e547', mode: 'Both', price: 350 },
  { id: 6, title: 'Microsoft Office Suite', category: 'Office Skills', description: 'Enhance your productivity with expert-level skills in Word, Excel, and PowerPoint.', duration: '4 Weeks', imageUrl: 'https://images.unsplash.com/photo-1599658880436-c61792e70672?q=80&w=600&auto=format&fit=crop', mode: 'Onsite', price: 150 },
  { id: 7, title: 'Fullstack Web Development (MERN)', category: 'Development', description: 'Become a full-stack developer by mastering MongoDB, Express.js, React, and Node.js.', duration: '16 Weeks', imageUrl: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 750 },
  { id: 8, title: 'Certified Ethical Hacker (CEH) Prep', category: 'Cybersecurity', description: 'Prepare for the CEH certification with in-depth training on hacking methodologies and security.', duration: '12 Weeks', imageUrl: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?q=80&w=600&auto=format&fit=crop', mode: 'Online', price: 600 },
  { id: 9, title: 'Introduction to AI & Machine Learning', category: 'AI & ML', description: 'Step into the world of AI. Learn the fundamentals of machine learning models and neural networks.', duration: '10 Weeks', imageUrl: 'https://images.unsplash.com/photo-1535378620166-273708d44e4c?q=80&w=600&auto=format&fit=crop', mode: 'Online', price: 500 },
  { id: 10, title: 'Database Management with SQL', category: 'Data', description: 'Master the art of database management, from writing complex SQL queries to designing efficient schemas.', duration: '8 Weeks', imageUrl: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 400 },
  { id: 11, title: 'Advanced React & State Management', category: 'Development', description: 'Deepen your React knowledge with advanced hooks, state management patterns, and performance optimization.', duration: '6 Weeks', imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop', mode: 'Online', price: 300 },
  { id: 12, title: 'Backend Development with Node.js', category: 'Development', description: 'Build scalable and efficient server-side applications using Node.js, Express, and APIs.', duration: '10 Weeks', imageUrl: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 500 },
  { id: 13, title: 'Cloud Computing with AWS', category: 'Cloud Computing', description: 'Learn to design, deploy, and manage scalable applications on Amazon Web Services (AWS), the leading cloud platform.', duration: '10 Weeks', imageUrl: 'https://images.unsplash.com/photo-1627552245715-77d79bbf6fe2?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 550 },
  { id: 14, title: 'Mobile App Development (Flutter)', category: 'Development', description: 'Build beautiful, natively compiled applications for mobile, web, and desktop from a single codebase with Google\'s Flutter.', duration: '12 Weeks', imageUrl: 'https://images.unsplash.com/photo-1617040619263-41c5a9ca7521?q=80&w=600&auto=format&fit=crop', mode: 'Online', price: 550 },
  { id: 15, title: 'Video Editing with Premiere Pro', category: 'Creative', description: 'Master the art of video editing, from basic cuts to advanced effects and color grading, using Adobe Premiere Pro.', duration: '6 Weeks', imageUrl: 'https://images.unsplash.com/photo-1574717024633-6005c4864a98?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 280 },
  { id: 16, title: 'Agile Project Management', category: 'Management', description: 'Learn Agile methodologies and Scrum framework to manage complex projects, improve team collaboration, and deliver value faster.', duration: '4 Weeks', imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=600&auto=format&fit=crop', mode: 'Online', price: 200 },
  { id: 17, title: 'Cybersecurity Fundamentals', category: 'Cybersecurity', description: 'Understand the core concepts of cybersecurity, including threat analysis, network security, and cryptography to protect digital assets.', duration: '8 Weeks', imageUrl: 'https://images.unsplash.com/photo-1544890225-2fde0e66f0d4?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 450 },
  { id: 18, title: 'Introduction to DevOps', category: 'DevOps', description: 'Learn DevOps culture and master tools like Docker & Kubernetes to automate and streamline development workflows.', duration: '12 Weeks', imageUrl: 'https://images.unsplash.com/photo-1634914275472-33a1e9c203b5?q=80&w=600&auto=format&fit=crop', mode: 'Online', price: 650 },
  { id: 19, title: 'Product Management Fundamentals', category: 'Management', description: 'Master the product lifecycle, from ideation and market research to launch and iteration. Lead teams and build products customers love.', duration: '8 Weeks', imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 480 },
  { id: 20, title: 'Blockchain & Cryptocurrency Basics', category: 'Blockchain', description: 'Dive into decentralized technology. Understand the fundamentals of blockchain, smart contracts, and the cryptocurrency ecosystem.', duration: '6 Weeks', imageUrl: 'https://images.unsplash.com/photo-1640286599183-b33a7d084050?q=80&w=600&auto=format&fit=crop', mode: 'Online', price: 400 },
  { id: 21, title: 'Advanced Excel for Business', category: 'Data', description: 'Go beyond basic spreadsheets. Master advanced formulas, pivot tables, data visualization, and macros to become an Excel power user.', duration: '4 Weeks', imageUrl: 'https://images.unsplash.com/photo-1633464197419-548a85fa52a3?q=80&w=600&auto=format&fit=crop', mode: 'Onsite', price: 200 },
  { id: 22, title: 'Social Media Marketing Strategy', category: 'Marketing', description: 'Create and implement effective social media strategies. Master content creation, community management, and advertising analytics.', duration: '6 Weeks', imageUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=600&auto=format&fit=crop', mode: 'Both', price: 300 },
];

export const PRINTING_SERVICES: PrintingService[] = [
  { id: 1, title: 'Business Cards', category: 'Stationery', description: 'Premium business cards in various finishes to make a bold statement.', imageUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=870&auto=format&fit=crop', basePrice: 15, pricePerUnit: 0.10 },
  { id: 2, title: 'Flyers & Leaflets', category: 'Marketing', description: 'Full-color flyers perfect for promotions, events, and mailouts.', imageUrl: 'https://images.unsplash.com/photo-1618347353236-9d5d3c8c683b?q=80&w=870&auto=format&fit=crop', basePrice: 25, pricePerUnit: 0.08 },
  { id: 3, title: 'Roll-Up Banners', category: 'Large Format', description: 'Portable and durable roll-up banners for trade shows and events.', imageUrl: 'https://images.unsplash.com/photo-1587843801539-7105035f5b24?q=80&w=774&auto=format&fit=crop', basePrice: 70 },
  { id: 4, title: 'Branded T-Shirts', category: 'Apparel', description: 'High-quality custom t-shirt printing for your team, event, or brand.', imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=880&auto=format&fit=crop', basePrice: 10, pricePerUnit: 12 },
  { id: 5, title: 'Brochures', category: 'Marketing', description: 'Professionally folded brochures to showcase your products and services.', imageUrl: 'https://images.unsplash.com/photo-1618292494086-7a1420b98b77?q=80&w=870&auto=format&fit=crop', basePrice: 40, pricePerUnit: 0.5 },
  { id: 6, title: 'ID Cards', category: 'Stationery', description: 'Durable, high-security PVC ID cards for corporate and personal use.', imageUrl: 'https://images.unsplash.com/photo-1620327428383-3c9c99d03108?q=80&w=870&auto=format&fit=crop', basePrice: 5, pricePerUnit: 3 },
  { id: 7, title: 'Posters', category: 'Large Format', description: 'Vibrant, large-format posters for indoor and outdoor advertising.', imageUrl: 'https://images.unsplash.com/photo-1541848569888-2d4d5a9d0a1b?q=80&w=774&auto=format&fit=crop', basePrice: 15 },
  { id: 8, title: 'Custom Mugs', category: 'Gifts & Promo', description: 'Personalized mugs perfect for corporate gifts or personal use.', imageUrl: 'https://images.unsplash.com/photo-1510624026016-8d38405419b4?q=80&w=870&auto=format&fit=crop', basePrice: 8, pricePerUnit: 6 },
  { id: 9, title: 'Stickers & Labels', category: 'Marketing', description: 'Custom-cut stickers and labels on high-quality vinyl or paper stock.', imageUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?q=80&w=869&auto=format&fit=crop', basePrice: 20, pricePerUnit: 0.2 },
  { id: 10, title: 'Wedding Invitation Cards', category: 'Events', description: 'Elegant and bespoke wedding invitations to announce your special day in style. Various paper and finish options available.', imageUrl: 'https://images.unsplash.com/photo-1596752892913-24151152a5c4?q=80&w=870&auto=format&fit=crop', basePrice: 50, pricePerUnit: 1.5 },
  { id: 11, title: 'Product Labels & Packaging', category: 'Branding', description: 'High-quality custom labels and packaging sleeves to make your products stand out on the shelf.', imageUrl: 'https://images.unsplash.com/photo-1620917633216-9e6a9a3f2d2b?q=80&w=870&auto=format&fit=crop', basePrice: 30, pricePerUnit: 0.25 },
  { id: 12, title: 'Custom Notepads', category: 'Stationery', description: 'Branded notepads for your office or as promotional giveaways. Available in various sizes and binding options.', imageUrl: 'https://images.unsplash.com/photo-1583485535509-32cf59371715?q=80&w=870&auto=format&fit=crop', basePrice: 20, pricePerUnit: 2 },
  { id: 13, title: 'Canvas Prints', category: 'Gifts & Decor', description: 'Turn your favorite photos into beautiful art with our high-quality canvas prints. Perfect for home or office decor.', imageUrl: 'https://images.unsplash.com/photo-1593952542972-74914109f2d2b?q=80&w=870&auto=format&fit=crop', basePrice: 45 },
  { id: 14, title: 'Vehicle Branding', category: 'Large Format', description: 'Transform your vehicle into a mobile billboard with our durable and eye-catching vehicle wraps and branding.', imageUrl: 'https://images.unsplash.com/photo-1617451697888-f5429b4a8e2e?q=80&w=870&auto=format&fit=crop', basePrice: 250 },
  { id: 15, title: 'Letterheads', category: 'Stationery', description: 'Official company letterheads printed on premium paper to enhance your corporate identity.', imageUrl: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?q=80&w=870&auto=format&fit=crop', basePrice: 35, pricePerUnit: 0.15 },
  { id: 16, title: 'Branded Calendars', category: 'Gifts & Promo', description: 'Custom desk or wall calendars featuring your brand. A perfect corporate gift that lasts all year.', imageUrl: 'https://images.unsplash.com/photo-1581333123733-6cde071a7612?q=80&w=870&auto=format&fit=crop', basePrice: 25, pricePerUnit: 5 },
  { id: 17, title: 'Presentation Folders', category: 'Stationery', description: 'Professionally designed presentation folders to organize and present your documents with style.', imageUrl: 'https://images.unsplash.com/photo-1637215114179-13093557e408?q=80&w=870&auto=format&fit=crop', basePrice: 50, pricePerUnit: 1.2 },
  { id: 18, title: 'Restaurant Menus', category: 'Marketing', description: 'Durable, high-quality menus designed to be appealing and easy to read. Various finishes available.', imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=870&auto=format&fit=crop', basePrice: 30, pricePerUnit: 2.5 },
  { id: 19, title: 'Event Tickets', category: 'Events', description: 'Custom-designed tickets for concerts, conferences, and parties with optional security features.', imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=870&auto=format&fit=crop', basePrice: 20, pricePerUnit: 0.3 },
];


export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Blessing E.', role: 'Web Development Student', quote: 'The hands-on training at Smarttech was incredible. I built a full portfolio and landed a job before I even graduated!', imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop' },
  { id: 2, name: 'David O.', role: 'Printing Client', quote: 'SmartPrint delivered exceptional quality on our brochures, and their turnaround time was faster than anyone else we\'ve worked with. Highly recommended!', imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop' },
  { id: 3, name: 'Grace A.', role: 'UI/UX Design Student', quote: 'The instructors are industry experts who genuinely care about your success. The curriculum is up-to-date and very practical.', imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=600&auto=format&fit=crop' },
];

export const PRINTING_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'ABC Corp', role: 'Marketing Manager', quote: 'The banners we ordered for our conference were stunning. The colors were vibrant and the quality was top-notch. Delivery was right on schedule!', imageUrl: 'https://images.unsplash.com/photo-1573497491208-6b1acb260507?q=80&w=600&auto=format&fit=crop' },
  { id: 2, name: 'Events by Sarah', role: 'Event Planner', quote: 'I rely on Smart Printing for all my client events. From invitations to programs, they always deliver beautiful work that impresses my clients. Their customer service is fantastic.', imageUrl: 'https://images.unsplash.com/photo-1604302192136-1e4e3e4a2e2d?q=80&w=600&auto=format&fit=crop' },
  { id: 3, name: 'Mike R.', role: 'Startup Founder', quote: 'Getting our first batch of business cards was a breeze. The online ordering system is so simple, and the final product made our new brand look incredibly professional.', imageUrl: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=600&auto=format&fit=crop' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: 1, title: 'Corporate Branding Package', category: 'SmartPrint', imageUrl: 'https://picsum.photos/seed/portfolio1/600/400' },
  { id: 2, title: 'E-commerce Website', category: 'Smarttech Student Work', imageUrl: 'https://picsum.photos/seed/portfolio2/600/600' },
  { id: 3, title: 'Event Banners & Signage', category: 'SmartPrint', imageUrl: 'https://picsum.photos/seed/portfolio3/600/400' },
  { id: 4, title: 'Mobile App UI Design', category: 'Smarttech Student Work', imageUrl: 'https://picsum.photos/seed/portfolio4/400/600' },
  { id: 5, title: 'Custom T-Shirt Series', category: 'SmartPrint', imageUrl: 'https://picsum.photos/seed/portfolio5/600/400' },
  { id: 6, title: 'Marketing Campaign Flyers', category: 'SmartPrint', imageUrl: 'https://picsum.photos/seed/portfolio6/400/600' },
];

export const ARTICLES: Article[] = [
  { 
    id: 1, 
    title: 'Top 5 Digital Skills to Learn in 2025', 
    slug: 'top-5-digital-skills-to-learn-in-2025',
    description: 'Discover the most in-demand digital skills shaping the future job market — from web development to data analytics. Learn how Smarttech can help you get ahead.',
    date: '2025-11-07',
    author: 'Smartsoft Tech Team'
  },
  { 
    id: 2, 
    title: 'How to Build Your Brand with Quality Printing', 
    slug: 'how-to-build-your-brand-with-quality-printing',
    description: 'High-quality printing helps your brand stand out. Explore how SmartPrint combines design and innovation to make your business unforgettable.',
    date: '2025-11-07',
    author: 'Smartsoft Print Team'
  },
  { 
    id: 3, 
    title: 'Why Digital Skills Are the Future of Business', 
    slug: 'why-digital-skills-are-the-future-of-business',
    description: 'Businesses that embrace digital transformation thrive. Here’s why learning digital skills today can secure your success tomorrow.',
    date: '2025-11-07',
    author: 'Smarttech'
  },
];

export const BANNERS: Banner[] = [
    {
        id: 1,
        page: 'home',
        title: 'Your Future Starts Here',
        subtitle: 'Empowering ideas through education and innovation.',
        imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop',
        ctaText: 'Get Started',
        ctaLink: '/contact'
    },
    {
        id: 2,
        page: 'home',
        title: 'Innovate with Technology',
        subtitle: 'Master in-demand skills with our cutting-edge tech courses at Smarttech.',
        imageUrl: 'https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=2070&auto=format&fit=crop',
        ctaText: 'Explore Courses',
        ctaLink: '/academy'
    },
    {
        id: 3,
        page: 'home',
        title: 'Vibrant Designs, Quality Prints',
        subtitle: 'Bring your brand to life with stunning visuals and professional printing services.',
        imageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=2068&auto=format&fit=crop',
        ctaText: 'View Print Services',
        ctaLink: '/printing'
    },
    {
        id: 4,
        page: 'academy',
        title: 'Smarttech',
        subtitle: 'Empowering the Next Generation of Tech-Driven Professionals.',
        imageUrl: 'https://picsum.photos/seed/academybanner/1920/1080'
    },
    {
        id: 5,
        page: 'printing',
        title: 'Professional Printing, Simplified',
        subtitle: 'From business cards to large banners, get high-quality prints delivered fast. Get an instant quote and order online in minutes.',
        imageUrl: 'https://picsum.photos/seed/printingbanner/1920/1080'
    },
    {
        id: 6,
        page: 'ai-tools',
        title: 'AI Creative Suite',
        subtitle: 'Harness the power of Gemini to fuel your creativity and productivity.',
        imageUrl: 'https://picsum.photos/seed/aitools/1920/1080'
    }
];
