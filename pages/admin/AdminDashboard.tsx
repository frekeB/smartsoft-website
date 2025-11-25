
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useCurrency } from '../../contexts/CurrencyContext';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex items-center transition-transform transform hover:scale-105">
        <div className={`p-4 rounded-full ${color} text-white mr-4 shadow-lg`}>
            {icon}
        </div>
        <div>
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</h4>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
        </div>
    </div>
);

const AdminDashboard: React.FC = () => {
    const { courses, orders, users, articles, printingServices } = useData();
    const { formatCurrency } = useCurrency();

    const totalRevenue = orders.filter(o => o.status !== 'Cancelled').reduce((acc, order) => acc + order.totalCost, 0);
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const recentUsers = users.slice(-5).reverse();

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Dashboard Overview</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back, Admin. Here's what's happening today.</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                <StatCard 
                    title="Total Revenue" 
                    value={formatCurrency(totalRevenue)} 
                    color="bg-gradient-to-r from-green-400 to-green-600"
                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
                />
                <StatCard 
                    title="Active Students" 
                    value={users.filter(u => u.role === 'Student').length} 
                    color="bg-gradient-to-r from-blue-400 to-blue-600"
                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>}
                />
                <StatCard 
                    title="Pending Orders" 
                    value={pendingOrders} 
                    color="bg-gradient-to-r from-yellow-400 to-yellow-600"
                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
                />
                <StatCard 
                    title="Total Courses" 
                    value={courses.length} 
                    color="bg-gradient-to-r from-purple-400 to-purple-600"
                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>}
                />
                <StatCard 
                    title="Total Services" 
                    value={printingServices.length} 
                    color="bg-gradient-to-r from-indigo-400 to-indigo-600"
                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders Table */}
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white">Recent Orders</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 dark:bg-gray-700/50">
                                <tr className="text-gray-500 dark:text-gray-400 uppercase text-xs tracking-wider">
                                    <th className="px-6 py-3">ID</th>
                                    <th className="px-6 py-3">Customer</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-sm text-gray-700 dark:text-gray-300">
                                {orders.slice(0, 5).map(order => (
                                    <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                        <td className="px-6 py-4 font-mono">#{order.id.slice(-6)}</td>
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-900 dark:text-white">{order.customerName}</div>
                                            <div className="text-xs text-gray-500">{order.serviceTitle}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                                order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                                order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                                order.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                                                'bg-blue-100 text-blue-800'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right font-medium">{formatCurrency(order.totalCost)}</td>
                                    </tr>
                                ))}
                                {orders.length === 0 && <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">No orders yet.</td></tr>}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* New Users & Quick Stats */}
                <div className="space-y-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                         <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Newest Members</h3>
                         <ul className="space-y-4">
                            {recentUsers.map(user => (
                                <li key={user.id} className="flex items-center space-x-3">
                                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-smart-blue text-white flex items-center justify-center font-bold">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user.name}</p>
                                        <p className="text-xs text-gray-500 truncate">{user.role}</p>
                                    </div>
                                    <div className="text-xs text-gray-400">{new Date(user.joinedDate).toLocaleDateString()}</div>
                                </li>
                            ))}
                             {recentUsers.length === 0 && <p className="text-gray-500 text-sm">No users yet.</p>}
                         </ul>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Content Stats</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-300">Published Articles</span>
                                <span className="font-bold text-gray-900 dark:text-white">{articles.length}</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '70%' }}></div>
                            </div>
                            <p className="text-xs text-gray-500">Blog content helps SEO. Keep posting!</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
