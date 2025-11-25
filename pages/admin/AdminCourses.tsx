
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Course } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';
import { fileToBase64 } from '../../utils/helpers';

const AdminCourses: React.FC = () => {
    const { courses, deleteCourse, addCourse, updateCourse } = useData();
    const { formatCurrency } = useCurrency();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [imgMode, setImgMode] = useState<'url' | 'upload'>('url');
    
    const initialFormState: Partial<Course> = {
        title: '', category: 'Development', description: '', price: 0, duration: '', mode: 'Online', imageUrl: 'https://picsum.photos/200/300'
    };
    const [formData, setFormData] = useState<Partial<Course>>(initialFormState);

    const handleDelete = (id: number) => {
        if(window.confirm('Are you sure you want to delete this course?')) {
            deleteCourse(id);
        }
    };

    const handleEditClick = (course: Course) => {
        setFormData(course);
        setIsEditMode(true);
        setIsModalOpen(true);
    };

    const handleAddClick = () => {
        setFormData(initialFormState);
        setIsEditMode(false);
        setIsModalOpen(true);
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            try {
                const base64 = await fileToBase64(file);
                setFormData({ ...formData, imageUrl: `data:${file.type};base64,${base64}` });
            } catch (err) {
                console.error("Error converting file", err);
            }
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditMode && formData.id) {
            updateCourse(formData as Course);
        } else {
            const course: Course = {
                id: Date.now(),
                ...formData as Course
            };
            addCourse(course);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Course Management</h2>
                <button onClick={handleAddClick} className="inline-flex items-center px-4 py-2 bg-smart-blue border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-smart-blue-dark focus:outline-none focus:border-blue-900 focus:ring ring-blue-300 disabled:opacity-25 transition ease-in-out duration-150">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                    Add New Course
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Course</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Category</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Mode</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Price</th>
                                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {courses.map(course => (
                                <tr key={course.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10">
                                                <img className="h-10 w-10 rounded object-cover" src={course.imageUrl} alt="" />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900 dark:text-white">{course.title}</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400">{course.duration}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                            {course.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{course.mode}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(course.price)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => handleEditClick(course)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-4">Edit</button>
                                        <button onClick={() => handleDelete(course.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Delete</button>
                                    </td>
                                </tr>
                            ))}
                            {courses.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-4 text-center text-gray-500">No courses available. Add one to get started.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 transition-opacity" aria-hidden="true" onClick={() => setIsModalOpen(false)}>
                            <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
                        </div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div className="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
                            <div className="bg-white dark:bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">
                                    {isEditMode ? 'Edit Course' : 'Add New Course'}
                                </h3>
                                <form id="courseForm" onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                                        <input type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                                            <select className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                                                <option>Development</option><option>Design</option><option>Marketing</option><option>Data</option><option>Cybersecurity</option><option>Cloud Computing</option><option>Management</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price</label>
                                            <input type="number" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Duration</label>
                                            <input type="text" required placeholder="e.g. 8 Weeks" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Mode</label>
                                            <select className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                value={formData.mode} onChange={e => setFormData({...formData, mode: e.target.value as any})}>
                                                <option>Online</option><option>Onsite</option><option>Both</option>
                                            </select>
                                        </div>
                                    </div>
                                    
                                    {/* Image Upload Section */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Course Thumbnail</label>
                                        <div className="flex items-center space-x-4 mb-2">
                                            <button type="button" onClick={() => setImgMode('url')} className={`px-3 py-1 rounded text-xs font-medium ${imgMode === 'url' ? 'bg-smart-blue text-white' : 'bg-gray-200 text-gray-700'}`}>URL</button>
                                            <button type="button" onClick={() => setImgMode('upload')} className={`px-3 py-1 rounded text-xs font-medium ${imgMode === 'upload' ? 'bg-smart-blue text-white' : 'bg-gray-200 text-gray-700'}`}>Upload</button>
                                        </div>
                                        
                                        {imgMode === 'url' ? (
                                            <input type="text" className="block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                                placeholder="https://..."
                                                value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                                        ) : (
                                            <input type="file" accept="image/*" onChange={handleFileChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-smart-blue hover:file:bg-blue-100" />
                                        )}
                                        
                                        {formData.imageUrl && (
                                            <div className="mt-2">
                                                <p className="text-xs text-gray-500 mb-1">Preview:</p>
                                                <img src={formData.imageUrl} alt="Preview" className="h-20 w-20 object-cover rounded" />
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                                        <textarea required rows={3} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                                    </div>
                                </form>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-700 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                <button type="submit" form="courseForm" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-smart-blue text-base font-medium text-white hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue sm:ml-3 sm:w-auto sm:text-sm">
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

export default AdminCourses;
