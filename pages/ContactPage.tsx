import React from 'react';
import Tooltip from '../components/Tooltip';

const HeroBanner: React.FC = () => (
    <div className="bg-smart-blue py-20 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-extrabold animate-fade-in-up opacity-0">We'd Love to Hear From You</h1>
            <p className="mt-2 text-lg text-blue-200 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>Whether you have a question about our courses, a printing project, or anything else, our team is ready to answer all your questions.</p>
        </div>
    </div>
);

const ContactForm: React.FC = () => {
    const formInputStyle = "mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-smart-blue focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400";
    
    return (
        <form className="mt-8 space-y-6">
            <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                <input type="text" id="contact-name" name="name" required aria-required="true" className={formInputStyle} />
            </div>
            <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <input type="email" id="contact-email" name="email" required aria-required="true" className={formInputStyle} />
            </div>
            <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                <input type="text" id="contact-subject" name="subject" required aria-required="true" className={formInputStyle} />
            </div>
            <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                <textarea id="contact-message" name="message" rows={4} required aria-required="true" className={formInputStyle}></textarea>
            </div>
            <div>
                <Tooltip text="Submit your message to our team">
                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-smart-blue hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue transition-all duration-300 transform hover:scale-105">Send Message</button>
                </Tooltip>
            </div>
        </form>
    );
};

const ContactInfo: React.FC = () => (
    <div className="space-y-8">
        <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">Office Address</h3>
            <p className="mt-1 text-gray-600 dark:text-gray-400">Ogbonnaya Onu Polytechnic Aba, Abia State, Nigeria.</p>
        </div>
        <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">Phone Numbers</h3>
            <p className="mt-1 text-gray-600 dark:text-gray-400">+234 803 258 7907</p>
            <p className="mt-1 text-gray-600 dark:text-gray-400">+234 802 372 1609</p>
        </div>
        <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">Email</h3>
            <a href="mailto:smartsofttech@gmail.com" className="mt-1 text-smart-blue hover:underline dark:text-blue-400">smartsofttech@gmail.com</a>
        </div>
        <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">Follow Us</h3>
            <div className="flex space-x-4 mt-2">
                <Tooltip text="Find us on Facebook">
                    <a href="https://facebook.com/smartsofttechnologies" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-smart-blue dark:hover:text-blue-400 transition-transform duration-300 transform hover:scale-110">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-label="Facebook Page"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                    </a>
                </Tooltip>
                 <Tooltip text="Follow us on Instagram">
                    <a href="https://instagram.com/smartsofttechnologies" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-smart-blue dark:hover:text-blue-400 transition-transform duration-300 transform hover:scale-110">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-label="Instagram Profile"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427.465C9.795 2.013 10.148 2 12.315 2zm-1.161 1.043c-2.446 0-2.786.01-3.79.058-.975.045-1.504.207-1.857.344-.467.182-.86.399-1.249.788-.389.389-.606.782-.788 1.249-.137.353-.3.882-.344 1.857-.049 1.003-.058 1.344-.058 3.79s.01 2.787.058 3.79c.045.975.207 1.504.344 1.857.182.466.399.86.788 1.249.389.389.782.606 1.249.788.353.137.882.3 1.857.344 1.004.048 1.344.058 3.79.058s2.787-.01 3.79-.058c.975-.045 1.504-.207 1.857.344.467-.182.86-.399 1.249-.788.389-.389.606-.782.788-1.249.137-.353-.3-.882-.344-1.857.048-1.004.058-1.344.058-3.79s-.01-2.787-.058-3.79c-.045-.975-.207-1.504-.344-1.857a3.49 3.49 0 00-.788-1.249 3.49 3.49 0 00-1.249-.788c-.353-.137-.882-.3-1.857-.344-1.004-.048-1.344-.058-3.79-.058zM12 6.865a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm0 8.468a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666zm5.338-9.87a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" clipRule="evenodd" /></svg>
                    </a>
                </Tooltip>
            </div>
        </div>
    </div>
);


const ContactPage: React.FC = () => {
    return (
        <div>
            <HeroBanner />
            <div className="py-16 lg:py-24 bg-white dark:bg-gray-900 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-2xl animate-fade-in-up opacity-0">
                        <h2 className="text-3xl font-extrabold text-smart-blue dark:text-blue-300">Send us a message</h2>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">Please fill out the form below and we'll get back to you as soon as possible.</p>
                        <ContactForm />
                    </div>
                    <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                       <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Information</h2>
                       <ContactInfo />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;