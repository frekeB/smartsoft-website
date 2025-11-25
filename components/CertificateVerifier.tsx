import React, { useState, FormEvent, useEffect } from 'react';
import Tooltip from './Tooltip';

const CertificateVerifier: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [certificateId, setCertificateId] = useState('');
    const [verificationResult, setVerificationResult] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const togglePanel = () => {
        setIsOpen(!isOpen);
    };

    // Reset form state when panel closes
    useEffect(() => {
        if (!isOpen) {
            setTimeout(() => {
                setCertificateId('');
                setVerificationResult(null);
                setError('');
                setIsLoading(false);
            }, 300); // Delay to allow animation to finish
        }
    }, [isOpen]);

    const handleVerify = (e: FormEvent) => {
        e.preventDefault();
        if (!certificateId) {
            setError('Please enter a certificate ID.');
            setVerificationResult(null);
            return;
        }
        setError('');
        setIsLoading(true);
        setVerificationResult(null);

        // Mock verification logic
        setTimeout(() => {
            if (certificateId.toUpperCase() === 'ST-CERT-2024-001') {
                setVerificationResult('✅ Certificate Valid: Issued to John Doe for Graphic Design Mastery on 15th June 2024.');
            } else {
                setVerificationResult('❌ Invalid Certificate ID. Please check the ID and try again.');
            }
            setIsLoading(false);
        }, 1500);
    };

    return (
        <>
            {/* Trigger Button */}
            <div className="fixed top-1/2 -translate-y-1/2 right-0 z-40">
                <Tooltip text="Verify a Certificate">
                    <button
                        onClick={togglePanel}
                        className="bg-smart-blue text-white py-4 px-2 rounded-l-md shadow-lg transform hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue transition-all"
                        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
                        aria-label="Open certificate verifier"
                        aria-expanded={isOpen}
                    >
                        <span className="tracking-wider font-semibold">Verify Certificate</span>
                    </button>
                </Tooltip>
            </div>

            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black bg-opacity-60 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={togglePanel}
                aria-hidden="true"
            ></div>

            {/* Panel */}
            <div
                id="certificate-verifier-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="verifier-title"
                className={`fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="p-6 h-full flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h2 id="verifier-title" className="text-2xl font-extrabold text-smart-blue dark:text-blue-300">Verify a Certificate</h2>
                        <Tooltip text="Close">
                            <button onClick={togglePanel} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                <span className="sr-only">Close panel</span>
                            </button>
                        </Tooltip>
                    </div>
                    <p className="mb-6 text-gray-600 dark:text-gray-400">Enter the unique ID from a Smarttech certificate to verify its authenticity.</p>

                    <form onSubmit={handleVerify} className="space-y-6">
                        <div>
                            <label htmlFor="certificate-id-panel" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Certificate ID</label>
                            <input
                                type="text"
                                id="certificate-id-panel"
                                value={certificateId}
                                onChange={(e) => setCertificateId(e.target.value)}
                                placeholder="e.g., ST-CERT-2024-001"
                                className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-smart-blue focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                            />
                        </div>
                        <div>
                            <Tooltip text="Verify the authenticity of the certificate ID">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-smart-blue hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue disabled:bg-gray-400 transition-all duration-300 transform hover:scale-105"
                                >
                                    {isLoading ? 'Verifying...' : 'Verify Certificate'}
                                </button>
                            </Tooltip>
                        </div>
                    </form>
                    
                    <div className="mt-6">
                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                        {verificationResult && (
                            <div className={`mt-4 p-4 rounded-md text-center font-medium ${verificationResult.includes('Valid') ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
                                {verificationResult}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default CertificateVerifier;