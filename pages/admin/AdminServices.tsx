
import React, { useState, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { PrintingService } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';
import { fileToBase64 } from '../../utils/helpers';

const AdminServices: React.FC = () => {
    const { printingServices, updateService, addService, deleteService } = useData();
    const { formatCurrency } = useCurrency();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    
    // We track input mode (URL vs Upload) for each of the 4 slots
    const [imgModes, setImgModes] = useState<('url' | 'upload')[]>(['url', 'url', 'url', 'url']);
    
    const initialFormState: Partial<PrintingService> = {
        title: '', 
        category: 'Stationery', 
        description: '', 
        basePrice: 0, 
        pricePerUnit: 0, 
        imageUrl: '',
        images: ['', '', '', ''] // Initialize with 4 empty slots
    };
    const [formData, setFormData] = useState<Partial<PrintingService>>(initialFormState);

    const handleDelete = (id: number) => {
        if(window.confirm('Are you sure you want to delete this service?')) {
            deleteService(id);
        }
    };

    const handleEditClick = (service: PrintingService) => {
        // Ensure images array exists and has 4 slots
        const existingImages = service.images && service.images.length > 0 ? service.images : [service.imageUrl];
        const paddedImages = [...existingImages, '', '', '', ''].slice(0, 4);

        setFormData({ ...service, images: paddedImages });
        setIsEditMode(true);
        setIsModalOpen(true);
    };

    const handleAddClick = () => {
        setFormData(initialFormState);
        setImgModes(['url', 'url', 'url', 'url']);
        setIsEditMode(false);
        setIsModalOpen(true);
    };

    // Handle Image Change for a specific slot index
    const handleImageChange = (index: number, value: string) => {
        const newImages = [...(formData.images || [])];
        newImages[index] = value;
        setFormData({ ...formData, images: newImages });
    };

    const handleFileChange = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            try {
                const base64 = await fileToBase64(file);
                handleImageChange(index, `data:${file.type};base64,${base64}`);
            } catch (err) {
                console.error("Error converting file", err);
            }
        }
    };

    const toggleImgMode = (index: number, mode: 'url' | 'upload') => {
        const newModes = [...imgModes];
        newModes[index] = mode;
        setImgModes(newModes);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Ensure imageUrl (thumbnail) is set to the first non-empty image in the array
        const validImages = formData.images?.filter(img => img && img && img.trim() !== '') || [];
        const mainImage = validImages.length > 0 ? validImages[0] : 'https://picsum.photos/seed/print/800/600';

        const serviceData = {
            ...formData,
            imageUrl: mainImage,
            images: formData.images // Keep the array structure including empty strings to maintain slot order if desired, or filter here.
        } as PrintingService;

        if (isEditMode && formData.id) {
            updateService(serviceData);
        } else {
            const service: PrintingService = {
                id: Date.now(),
                ...serviceData
            };
            addService(service);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
             <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Printing & Services Management</h2>
                 <button onClick={handleAddClick} className="inline-flex items-center px-4 py-2 bg-smart-blue border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-smart-blue-dark focus:outline-none focus:border-blue-900 focus:ring ring-blue-300 disabled:opacity-25 transition ease-in-out duration-150">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                    Add New Service
                </button>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border border-gray-200 dark:border-gray-700">
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Service</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Category</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Base Price</th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {printingServices.map(service => (
                                <tr key={service.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10">
                                                <img className="h-10 w-10 rounded object-cover" src={service.imageUrl} alt="" />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900 dark:text-white">{service.title}</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs">{service.description}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{service.category}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                        {formatCurrency(service.basePrice)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                         <button onClick={() => handleEditClick(service)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-4">Edit</button>
                                         <button onClick={() => handleDelete(service.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Modal */}
             {isModalOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex min-h-screen items-center justify-center px-4 pt-4 pb-20 text-center sm:p-0">
                        <div className="fixed inset-0 transition-opacity" aria-hidden="true" onClick={() => setIsModalOpen(false)}>
                            <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
                        </div>
                        
                        <div className="relative inline-block bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-xl w-full flex flex-col max-h-[85vh]">
                            <div className="bg-white dark:bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4 overflow-y-auto">
                                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">
                                    {isEditMode ? 'Edit Service' : 'Add New Service'}
                                </h3>
                                <form id="serviceForm" onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                                        <input type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                                    </div>
                                    <div>
                                         <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                                         <select className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                             value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                                             <option>Stationery</option><option>Marketing</option><option>Large Format</option><option>Apparel</option><option>Gifts & Promo</option><option>Events</option><option>Branding</option>
                                         </select>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Base Price</label>
                                            <input type="number" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                value={formData.basePrice} onChange={e => setFormData({...formData, basePrice: Number(e.target.value)})} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price/Unit (Opt)</label>
                                            <input type="number" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                value={formData.pricePerUnit || 0} onChange={e => setFormData({...formData, pricePerUnit: Number(e.target.value)})} />
                                        </div>
                                    </div>
                                    
                                    {/* Image Upload Section - 4 Slots */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Product Images (Max 4)</label>
                                        <div className="space-y-4">
                                            {[0, 1, 2, 3].map((index) => (
                                                <div key={index} className="flex items-start space-x-2 p-2 bg-gray-50 dark:bg-gray-700/50 rounded border border-gray-100 dark:border-gray-700">
                                                    <div className="flex-shrink-0 w-16 h-16 bg-gray-200 dark:bg-gray-600 rounded overflow-hidden flex items-center justify-center">
                                                        {formData.images && formData.images[index] ? (
                                                            <img src={formData.images[index]} alt={`Slot ${index + 1}`} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <span className="text-xs text-gray-500">Empty</span>
                                                        )}
                                                    </div>
                                                    <div className="flex-grow space-y-2">
                                                        <div className="flex items-center space-x-2">
                                                            <span className="text-xs font-bold text-gray-500">Img {index + 1}</span>
                                                            <button type="button" onClick={() => toggleImgMode(index, 'url')} className={`px-2 py-0.5 rounded text-[10px] font-medium ${imgModes[index] === 'url' ? 'bg-smart-blue text-white' : 'bg-gray-200 text-gray-700'}`}>URL</button>
                                                            <button type="button" onClick={() => toggleImgMode(index, 'upload')} className={`px-2 py-0.5 rounded text-[10px] font-medium ${imgModes[index] === 'upload' ? 'bg-smart-blue text-white' : 'bg-gray-200 text-gray-700'}`}>Upload</button>
                                                            <button type="button" onClick={() => handleImageChange(index, '')} className="text-red-500 hover:text-red-700 text-[10px] ml-auto">Clear</button>
                                                        </div>
                                                        {imgModes[index] === 'url' ? (
                                                            <input 
                                                                type="text" 
                                                                className="block w-full text-xs border-gray-300 rounded shadow-sm p-1 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
                                                                placeholder="https://..."
                                                                value={formData.images ? formData.images[index] : ''} 
                                                                onChange={e => handleImageChange(index, e.target.value)} 
                                                            />
                                                        ) : (
                                                            <input 
                                                                type="file" 
                                                                accept="image/*" 
                                                                onChange={(e) => handleFileChange(index, e)} 
                                                                className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[10px] file:font-semibold file:bg-blue-50 file:text-smart-blue hover:file:bg-blue-100" 
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                                        <textarea required rows={3} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                                    </div>
                                </form>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-700 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse flex-shrink-0">
                                <button type="submit" form="serviceForm" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-smart-blue text-base font-medium text-white hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue sm:ml-3 sm:w-auto sm:text-sm">
                                    {isEditMode ? 'Update' : 'Create'}
                                </button>
                                <button type="button" onClick={() => setIsModalOpen(false)} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm dark:bg-gray-600 dark:text-white dark:border-gray-500 dark:hover:bg-gray-500">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminServices;
