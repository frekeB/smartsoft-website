import React from 'react';
import { Link } from 'react-router-dom';
import Tooltip from './Tooltip';
import Logo from './Logo';

const FacebookIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>;
const InstagramIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427.465C9.795 2.013 10.148 2 12.315 2zm-1.161 1.043c-2.446 0-2.786.01-3.79.058-.975.045-1.504.207-1.857.344-.467.182-.86.399-1.249.788-.389.389-.606.782-.788 1.249-.137.353-.3.882-.344 1.857-.049 1.003-.058 1.344-.058 3.79s.01 2.787.058 3.79c.045.975.207 1.504.344 1.857.182.466.399.86.788 1.249.389.389.782.606 1.249.788.353.137.882.3 1.857.344 1.004.048 1.344.058 3.79.058s2.787-.01 3.79-.058c.975-.045 1.504-.207 1.857.344.467-.182.86-.399 1.249-.788.389-.389.606-.782.788-1.249.137-.353-.3-.882-.344-1.857.048-1.004.058-1.344.058-3.79s-.01-2.787-.058-3.79c-.045-.975-.207-1.504-.344-1.857a3.49 3.49 0 00-.788-1.249 3.49 3.49 0 00-1.249-.788c-.353-.137-.882-.3-1.857-.344-1.004-.048-1.344-.058-3.79-.058zM12 6.865a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm0 8.468a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666zm5.338-9.87a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" clipRule="evenodd" /></svg>;
const LinkedInIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.128 0c0 1.14-.926 2.065-2.065 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" /></svg>;


const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* About Section */}
          <div className="space-y-4">
            <Logo textClassName="text-white text-xl" />
            <p className="text-gray-400">Empowering ideas through technology and innovation. Your one-stop partner for tech education and premium printing services.</p>
            <div className="flex space-x-4">
              <Tooltip text="Follow us on Facebook">
                <a href="https://facebook.com/smartsofttechnologies" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-transform duration-300 transform hover:scale-110"><FacebookIcon /></a>
              </Tooltip>
              <Tooltip text="Follow us on Instagram">
                <a href="https://instagram.com/smartsofttechnologies" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-transform duration-300 transform hover:scale-110"><InstagramIcon /></a>
              </Tooltip>
              <Tooltip text="Connect with us on LinkedIn">
                <a href="https://linkedin.com/company/smartsofttechnologies" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-transform duration-300 transform hover:scale-110"><LinkedInIcon /></a>
              </Tooltip>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/academy" className="text-gray-400 hover:text-white transition-colors">Smarttech</Link></li>
              <li><Link to="/printing" className="text-gray-400 hover:text-white transition-colors">SmartPrint</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">Articles</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase">Contact Us</h4>
            <ul className="mt-4 space-y-2 text-gray-400">
              <li className="flex items-start">
                  <span className="mt-1 mr-2">&#x1f4cd;</span> 
                  <span>Ogbonnaya Onu Polytechnic Aba, Abia State, Nigeria.</span>
              </li>
              <li className="flex items-center">
                  <span className="mr-2">&#x2709;</span> 
                  <a href="mailto:smartsofttech@gmail.com" className="hover:text-white">smartsofttech@gmail.com</a>
              </li>
               <li className="flex items-center">
                  <span className="mr-2">&#x1f4de;</span> 
                  <a href="tel:+2348032587907" className="hover:text-white">+234 803 258 7907</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase">Newsletter</h4>
            <p className="mt-4 text-gray-400">Stay updated with our latest courses and offers.</p>
            <form className="mt-4 flex flex-col sm:flex-row">
              <input type="email" placeholder="Your Email" className="w-full px-4 py-2 bg-gray-700 text-gray-200 border border-gray-600 rounded-md focus:ring-2 focus:ring-smart-blue focus:border-transparent" />
              <Tooltip text="Subscribe to our newsletter">
                <button type="submit" className="mt-2 sm:mt-0 sm:ml-2 bg-smart-blue hover:bg-smart-blue-dark text-white font-bold py-2 px-4 rounded-md transition-all duration-300 transform hover:scale-105">Subscribe</button>
              </Tooltip>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Smartsoft Technologies. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;