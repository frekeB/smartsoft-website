
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Article, Banner } from '../../types';
import { fileToBase64 } from '../../utils/helpers';

const AdminContent: React.FC = () => {
    const { articles, addArticle, deleteArticle, banners, updateBanner, addBanner, deleteBanner } = useData();
    
    // Article State
    const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
    const [newArticle, setNewArticle] = useState<Partial<Article>>({
        title: '', description: '', author: 'Smartsoft Team', slug: ''
    });

    // Banner State
    const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
    const [currentBanner, setCurrentBanner] = useState<Partial<Banner>>({
        page: 'home', title: '', subtitle: '', imageUrl: '', ctaText: '', ctaLink: ''
    });
    const [bannerEditMode, setBannerEditMode] = useState(false);
    const [bannerImgMode, setBannerImgMode] = useState<'url' | 'upload'>('url');

    // --- Article Handlers ---
    const handleDeleteArticle = (id: number) => {
        if (window.confirm('Delete this article?')) {
            deleteArticle(id);
        }
    };

    const handleArticleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const slug = newArticle.title?.toLowerCase().replace(/ /g, '-') || 'post';
        const article: Article = {
            id: Date.now(),
            slug,
            date: new Date().toISOString(),
            ...newArticle as Article
        };
        addArticle(article);
        setIsArticleModalOpen(false);
        setNewArticle({ title: '', description: '', author: 'Smartsoft Team', slug: '' });
    };

    // --- Banner Handlers ---
    const handleDeleteBanner = (id: number) => {
        if (window.confirm('Delete this banner?')) {
            deleteBanner(id);
        }
    };

    const handleEditBanner = (banner: Banner) => {
        setCurrentBanner(banner);
        setBannerEditMode(true);
        setIsBannerModalOpen(true);
    };

    const handleAddBanner = () => {
        setCurrentBanner({ page: 'home', title: '', subtitle: '', imageUrl: 'https://picsum.photos/1200/600', ctaText: '', ctaLink: '' });
        setBannerEditMode(false);
        setIsBannerModalOpen(true);
    };

    const handleBannerFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            try {
                const base64 = await fileToBase64(file);
                setCurrentBanner({ ...currentBanner, imageUrl: `data:${file.type};base64,${base64}` });
            } catch (err) {
                console.error("Error converting file", err);
            }
        }
    };

    const handleBannerSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (bannerEditMode && currentBanner.id) {
            updateBanner(currentBanner as Banner);
        } else {
            const banner: Banner = {
                id: Date.now(),
                ...currentBanner as Banner
            };
            addBanner(banner);
        }
        setIsBannerModalOpen(false);
    };

    // Group banners by page
    const bannersByPage = banners.reduce((acc, banner) => {
        const page = banner.page || 'Uncategorized';
        if (!acc[page]) acc[page] = [];
        acc[page].push(banner);
        return acc;
    }, {} as Record<string, Banner[]>);

    const formatPageTitle = (page: string) => {
        if (page === 'ai-tools') return 'AI Tools';
        return page.charAt(0).toUpperCase() + page.slice(1);
    };

    return (
        <div className="space-y-12">
            {/* --- Articles Section --- */}
            <section>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Blog Articles</h2>
                    <button onClick={() => setIsArticleModalOpen(true)} className="bg-smart-blue text-white px-4 py-2 rounded hover:bg-smart-blue-dark">
                        + New Article
                    </button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map(article => (
                        <div key={article.id} className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border border-gray-200 dark:border-gray-700 flex flex-col">
                            <div className="p-6 flex-1">
                                <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">{new Date(article.date).toLocaleDateString()}</div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">{article.title}</h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{article.description}</p>
                                <p className="text-xs text-gray-400">Author: {article.author}</p>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-700 px-6 py-3 flex justify-end">
                                <button onClick={() => handleDeleteArticle(article.id)} className="text-red-600 hover:text-red-900 text-sm font-medium">Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <hr className="border-gray-200 dark:border-gray-700" />

            {/* --- Banners Section --- */}
            <section>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Web Banners & Heroes</h2>
                    <button onClick={handleAddBanner} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                        + Add Banner
                    </button>
                </div>
                
                <div className="space-y-8">
                     {Object.entries(bannersByPage).map(([page, pageBanners]) => (
                        <div key={page} className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 capitalize flex items-center">
                                <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800">
                                    {formatPageTitle(page)}
                                </span>
                                <span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-auto">
                                    {pageBanners.length} Banner{pageBanners.length !== 1 && 's'}
                                </span>
                            </h3>
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                                {pageBanners.map(banner => (
                                    <div key={banner.id} className="relative group bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 transition-transform hover:scale-[1.01]">
                                        <div className="h-48 w-full relative">
                                            <img src={banner.imageUrl} alt={banner.title} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{banner.title}</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">{banner.subtitle}</p>
                                            {banner.ctaText && (
                                                <span className="inline-block mt-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{banner.ctaText} &rarr; {banner.ctaLink}</span>
                                            )}
                                            <div className="mt-4 flex justify-end space-x-3 border-t border-gray-100 dark:border-gray-700 pt-3">
                                                <button onClick={() => handleEditBanner(banner)} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</button>
                                                <button onClick={() => handleDeleteBanner(banner.id)} className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                     ))}
                     {banners.length === 0 && (
                        <p className="text-center text-gray-500 py-8">No banners found. Add one to get started.</p>
                     )}
                </div>
            </section>

            {/* Article Modal */}
            {isArticleModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg w-full max-w-md shadow-xl">
                        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Publish New Article</h3>
                        <form onSubmit={handleArticleSubmit} className="space-y-4">
                            <input 
                                type="text" placeholder="Article Title" required 
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                value={newArticle.title} onChange={e => setNewArticle({...newArticle, title: e.target.value})}
                            />
                            <textarea 
                                placeholder="Short Description" required rows={4}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                value={newArticle.description} onChange={e => setNewArticle({...newArticle, description: e.target.value})}
                            />
                            <input 
                                type="text" placeholder="Author Name" 
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                value={newArticle.author} onChange={e => setNewArticle({...newArticle, author: e.target.value})}
                            />
                            <div className="flex justify-end space-x-2 mt-4">
                                <button type="button" onClick={() => setIsArticleModalOpen(false)} className="px-4 py-2 border rounded text-gray-600 dark:text-gray-300 hover:bg-gray-100">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-smart-blue text-white rounded hover:bg-smart-blue-dark">Publish</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Banner Modal */}
            {isBannerModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg w-full max-w-lg shadow-xl my-8">
                        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">{bannerEditMode ? 'Edit Banner' : 'Add New Banner'}</h3>
                        <form onSubmit={handleBannerSubmit} className="space-y-4">
                             <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Page Location</label>
                                <select 
                                    className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    value={currentBanner.page} 
                                    onChange={e => setCurrentBanner({...currentBanner, page: e.target.value as any})}
                                >
                                    <option value="home">Home Page (Slider)</option>
                                    <option value="academy">Smarttech (Academy)</option>
                                    <option value="printing">SmartPrint (Printing)</option>
                                    <option value="ai-tools">AI Tools</option>
                                    <option value="about">About Us</option>
                                    <option value="contact">Contact</option>
                                    <option value="blog">Blog</option>
                                </select>
                            </div>

                            <input 
                                type="text" placeholder="Title" required 
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                value={currentBanner.title} onChange={e => setCurrentBanner({...currentBanner, title: e.target.value})}
                            />
                             <textarea 
                                placeholder="Subtitle / Description" rows={2}
                                className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                value={currentBanner.subtitle} onChange={e => setCurrentBanner({...currentBanner, subtitle: e.target.value})}
                            />

                             {/* Image Upload Section */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Banner Image</label>
                                <div className="flex items-center space-x-4 mb-2">
                                    <button type="button" onClick={() => setBannerImgMode('url')} className={`px-3 py-1 rounded text-xs font-medium ${bannerImgMode === 'url' ? 'bg-smart-blue text-white' : 'bg-gray-200 text-gray-700'}`}>URL</button>
                                    <button type="button" onClick={() => setBannerImgMode('upload')} className={`px-3 py-1 rounded text-xs font-medium ${bannerImgMode === 'upload' ? 'bg-smart-blue text-white' : 'bg-gray-200 text-gray-700'}`}>Upload</button>
                                </div>
                                
                                {bannerImgMode === 'url' ? (
                                    <input type="text" className="block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                        placeholder="https://..."
                                        value={currentBanner.imageUrl} onChange={e => setCurrentBanner({...currentBanner, imageUrl: e.target.value})} />
                                ) : (
                                    <input type="file" accept="image/*" onChange={handleBannerFileChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-smart-blue hover:file:bg-blue-100" />
                                )}
                                {currentBanner.imageUrl && (
                                    <img src={currentBanner.imageUrl} alt="Preview" className="mt-2 h-24 w-full object-cover rounded" />
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <input 
                                    type="text" placeholder="CTA Text (Optional)" 
                                    className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    value={currentBanner.ctaText || ''} onChange={e => setCurrentBanner({...currentBanner, ctaText: e.target.value})}
                                />
                                <input 
                                    type="text" placeholder="CTA Link (e.g. /contact)" 
                                    className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    value={currentBanner.ctaLink || ''} onChange={e => setCurrentBanner({...currentBanner, ctaLink: e.target.value})}
                                />
                            </div>

                            <div className="flex justify-end space-x-2 mt-6">
                                <button type="button" onClick={() => setIsBannerModalOpen(false)} className="px-4 py-2 border rounded text-gray-600 dark:text-gray-300 hover:bg-gray-100">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-smart-blue text-white rounded hover:bg-smart-blue-dark">Save Banner</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminContent;
