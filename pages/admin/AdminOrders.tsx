import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useCurrency } from '../../contexts/CurrencyContext';
import { Order } from '../../types';

const AdminOrders: React.FC = () => {
    const { orders, updateOrderStatus } = useData();
    const { formatCurrency } = useCurrency();

    const handleStatusChange = (id: string, newStatus: Order['status']) => {
        updateOrderStatus(id, newStatus);
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Print Orders</h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Order ID</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Customer</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Service</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Total</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>
                            <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {orders.map(order => (
                            <tr key={order.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">#{order.id.slice(-6)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                    <div className="font-medium text-gray-900 dark:text-white">{order.customerName}</div>
                                    <div className="text-xs">{order.email}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                    {order.serviceTitle} <span className="text-xs bg-gray-200 dark:bg-gray-600 px-1 rounded">x{order.quantity}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">{formatCurrency(order.totalCost)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(order.date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <select 
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order.id, e.target.value as any)}
                                        className={`text-xs font-semibold rounded-full px-2 py-1 border-0 cursor-pointer ${
                                            order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                            order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                            order.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                                            'bg-blue-100 text-blue-800'
                                        }`}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Processing">Processing</option>
                                        <option value="Completed">Completed</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                        {orders.length === 0 && <tr><td colSpan={6} className="text-center py-8 text-gray-500">No orders found.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminOrders;
