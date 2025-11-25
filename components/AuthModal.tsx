
import React, { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useModal } from '../contexts/ModalContext';
import Tooltip from './Tooltip';

declare global {
    interface Window {
        google: any;
    }
}

const EyeIcon: React.FC = () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
    </svg>
);

const EyeOffIcon: React.FC = () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 .528-1.667 1.34-3.153 2.34-4.396M6.125 6.125A10.051 10.051 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.051 10.051 0 01-2.34 4.396M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2 2l20 20"></path>
    </svg>
);

const AuthModal: React.FC = () => {
    const { isAuthModalOpen, closeAuthModal, defaultView } = useModal();
    const { login, signup, signupWithGoogle } = useAuth();
    const [view, setView] = useState<'login' | 'signup'>(defaultView);
    const navigate = useNavigate();
    
    // Form state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [agreed, setAgreed] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isAdminLogin, setIsAdminLogin] = useState(false);
    
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleClose = React.useCallback(() => {
        closeAuthModal();
        setTimeout(() => {
            setName(''); setEmail(''); setPassword(''); setPhone('');
            setAgreed(false); setRememberMe(false); setIsAdminLogin(false);
            setError(''); setIsLoading(false); setShowPassword(false);
        }, 300); // Reset after closing animation
    }, [closeAuthModal]);
    
    useEffect(() => {
        setView(defaultView);
    }, [defaultView]);
    
    useEffect(() => {
        if (isAuthModalOpen && view === 'signup' && window.google) {
            const handleGoogleCredentialResponse = async (response: any) => {
                setIsLoading(true);
                try {
                    await signupWithGoogle(response.credential);
                    handleClose();
                } catch (err: any) {
                    setError(err.message || 'Google Sign-Up failed.');
                } finally {
                    setIsLoading(false);
                }
            };
            
            try {
                window.google.accounts.id.initialize({
                    client_id: '1089233494452-0t2ctj09umpq3oa8koupc6pu3slisnfg.apps.googleusercontent.com',
                    callback: handleGoogleCredentialResponse,
                });
                window.google.accounts.id.renderButton(
                    document.getElementById('google-signup-button'),
                    { theme: 'outline', size: 'large', type: 'standard', text: 'signup_with', width: '300' }
                );
            } catch (error) {
                console.error("Google Sign-In initialization failed", error);
                setError("Google Sign-In is currently unavailable.");
            }
        }
    }, [isAuthModalOpen, view, signupWithGoogle, handleClose]);


    const resetForm = () => {
        setName(''); setEmail(''); setPassword(''); setPhone('');
        setAgreed(false); setRememberMe(false); setIsAdminLogin(false);
        setError(''); setIsLoading(false); setShowPassword(false);
    };
    
    const handleViewChange = (newView: 'login' | 'signup') => {
        setView(newView);
        resetForm();
    };

    const handleLogin = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await login({ email, password }, isAdminLogin);
            handleClose();
            
            // Redirect to admin dashboard if logged in as admin
            if (isAdminLogin) {
                navigate('/admin');
            }
        } catch (err: any) {
            setError(err.message || 'Failed to sign in.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSignup = async (e: FormEvent) => {
        e.preventDefault();
        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }
        if (!agreed) {
            setError("You must agree to the Terms & Conditions.");
            return;
        }
        setError('');
        setIsLoading(true);
        try {
            await signup({ name, email, password, phone, role: 'Student' });
            handleClose();
        } catch (err: any) {
            setError(err.message || 'Failed to create an account.');
        } finally {
            setIsLoading(false);
        }
    };

    if (!isAuthModalOpen) return null;

    const inputBaseClasses = "w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-smart-blue";
    const iconWrapperClasses = "absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400";

    return (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={handleClose}>
            <div 
                className="relative w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl flex overflow-hidden animate-fade-in-up" 
                style={{animationDuration: '0.4s'}}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Form Panel */}
                <div className="w-full md:w-3/5 p-8 sm:p-12 flex flex-col justify-center relative">
                    {/* Background for Signup View */}
                    {view === 'signup' && (
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-20 pointer-events-none"
                            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=2070&auto=format&fit=crop')" }}
                        ></div>
                    )}
                    <Tooltip text="Close window">
                        <button onClick={handleClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 z-20">
                           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </Tooltip>
                    
                    {view === 'login' ? (
                        <div className="w-full relative z-10">
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Hello!</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">Sign in to your account</p>
                            
                            <form className="mt-8 space-y-5" onSubmit={handleLogin}>
                                {error && <p className="text-red-600 text-sm text-center bg-red-100 dark:bg-red-900/40 p-3 rounded-md">{error}</p>}
                                
                                <div className="relative">
                                    <span className={iconWrapperClasses}>
                                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    </span>
                                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="E-mail" className={inputBaseClasses} />
                                </div>
                                
                                <div className="relative">
                                    <span className={iconWrapperClasses}>
                                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                    </span>
                                    <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className={`${inputBaseClasses} pr-10`} />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600">
                                        {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                                    </button>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center">
                                        <input id="remember-me" type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} className="focus:ring-smart-blue h-4 w-4 text-smart-blue border-gray-300 rounded" />
                                        <label htmlFor="remember-me" className="ml-2 text-gray-600 dark:text-gray-400">Remember me</label>
                                    </div>
                                    <a href="#" className="font-medium text-smart-blue dark:text-blue-400 hover:text-smart-blue-dark dark:hover:text-blue-300">Forgot password?</a>
                                </div>

                                <div className="flex items-center mt-2">
                                     <input 
                                        id="admin-login" 
                                        type="checkbox" 
                                        checked={isAdminLogin} 
                                        onChange={e => setIsAdminLogin(e.target.checked)} 
                                        className="focus:ring-smart-blue h-4 w-4 text-smart-blue border-gray-300 rounded" 
                                    />
                                     <label htmlFor="admin-login" className="ml-2 text-sm text-gray-600 dark:text-gray-400 font-medium">Login as Admin</label>
                                </div>

                                <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-smart-blue hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue disabled:bg-gray-400 transition-colors">
                                    {isLoading ? 'Signing In...' : 'SIGN IN'}
                                </button>

                                <p className="text-center text-sm text-gray-500 dark:text-gray-400 pt-2">
                                    Don't have an account?{' '}
                                    <button type="button" onClick={() => handleViewChange('signup')} className="font-semibold text-smart-blue dark:text-blue-400 hover:underline">Create</button>
                                </p>
                            </form>
                        </div>
                    ) : (
                        <div className="w-full relative z-10">
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Hello, friend!</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">Create your account</p>
                            
                            <form className="mt-8 space-y-5" onSubmit={handleSignup}>
                                {error && <p className="text-red-600 text-sm text-center bg-red-100 dark:bg-red-900/40 p-3 rounded-md">{error}</p>}
                                
                                <div className="relative">
                                    <span className={iconWrapperClasses}>
                                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                    </span>
                                    <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Name" className={inputBaseClasses} />
                                </div>

                                <div className="relative">
                                    <span className={iconWrapperClasses}>
                                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    </span>
                                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="E-mail" className={inputBaseClasses} />
                                </div>
                                
                                <div className="relative">
                                    <span className={iconWrapperClasses}>
                                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    </span>
                                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone (Optional)" className={inputBaseClasses} />
                                </div>

                                <div className="relative">
                                    <span className={iconWrapperClasses}>
                                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                    </span>
                                    <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className={`${inputBaseClasses} pr-10`} />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600">
                                        {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                                    </button>
                                </div>

                                 <div className="flex items-start">
                                    <input id="terms" type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-1 focus:ring-smart-blue h-4 w-4 text-smart-blue border-gray-300 rounded" />
                                    <label htmlFor="terms" className="ml-2 text-sm text-gray-600 dark:text-gray-400">I read and agree to <a href="#" className="text-smart-blue dark:text-blue-400 hover:underline">Terms & Conditions</a></label>
                                </div>

                                <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-smart-blue hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue disabled:bg-gray-400 transition-colors">
                                    {isLoading ? 'Creating Account...' : 'CREATE ACCOUNT'}
                                </button>
                                
                                <div className="relative flex py-2 items-center">
                                    <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                                    <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400 text-sm">or</span>
                                    <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                                </div>
                                <div id="google-signup-button" className="flex justify-center"></div>

                                 <p className="text-center text-sm text-gray-500 dark:text-gray-400 pt-2">
                                    Already have an account?{' '}
                                    <button type="button" onClick={() => handleViewChange('login')} className="font-semibold text-smart-blue dark:text-blue-400 hover:underline">Sign in</button>
                                </p>
                            </form>
                        </div>
                    )}
                </div>

                {/* Info Panel */}
                <div className="hidden md:flex md:w-2/5 bg-gradient-to-tr from-smart-blue to-blue-800 p-8 sm:p-12 flex-col justify-center items-center text-center text-white">
                    {view === 'login' ? (
                        <div className="animate-fade-in-up">
                            <h2 className="text-3xl font-bold">Welcome Back!</h2>
                            <p className="mt-4 leading-relaxed">Sign in to access your dashboard, manage your print orders, and continue your learning journey with Smarttech.</p>
                        </div>
                    ) : (
                        <div className="animate-fade-in-up">
                            <h2 className="text-3xl font-bold">Glad to see you! <span role="img" aria-label="happy face emoji">😊</span></h2>
                            <p className="mt-4 leading-relaxed">Create an account to unlock exclusive access to our courses, streamline your printing orders, and join our community.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
