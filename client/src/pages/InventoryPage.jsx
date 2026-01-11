import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { Package, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

const InventoryPage = () => {
    const { data: inventory, isLoading } = useQuery({
        queryKey: ['inventory'],
        queryFn: async () => {
            const response = await api.get('/inventory');
            return response.data;
        },
    });

    if (isLoading) {
        return <div className="flex items-center justify-center h-96"><div className="spinner border-primary-600"></div></div>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Inventory Management</h1>
                <p className="text-slate-600">Track medicines and supplies stock levels</p>
            </div>

            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Item Name</th>
                                <th>Category</th>
                                <th>Quantity</th>
                                <th>Min Stock</th>
                                <th>Expiry Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {inventory?.map((item) => {
                                const isLowStock = item.quantity <= item.minStockLevel;
                                const isExpiringSoon = item.expiryDate && new Date(item.expiryDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

                                return (
                                    <motion.tr
                                        key={item.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className={isLowStock || isExpiringSoon ? 'bg-warning-50' : ''}
                                    >
                                        <td className="font-medium">{item.name}</td>
                                        <td><span className="badge-secondary">{item.category}</span></td>
                                        <td>
                                            <span className={isLowStock ? 'text-danger-600 font-semibold' : ''}>
                                                {item.quantity} {item.unit}
                                            </span>
                                        </td>
                                        <td className="text-sm text-slate-600">{item.minStockLevel}</td>
                                        <td className="text-sm">
                                            {item.expiryDate ? format(new Date(item.expiryDate), 'MMM dd, yyyy') : '-'}
                                        </td>
                                        <td>
                                            {isLowStock && (
                                                <span className="badge-danger flex items-center gap-1 w-fit">
                                                    <AlertTriangle className="w-3 h-3" />
                                                    Low Stock
                                                </span>
                                            )}
                                            {isExpiringSoon && (
                                                <span className="badge-warning flex items-center gap-1 w-fit">
                                                    <AlertTriangle className="w-3 h-3" />
                                                    Expiring Soon
                                                </span>
                                            )}
                                            {!isLowStock && !isExpiringSoon && (
                                                <span className="badge-success">Good</span>
                                            )}
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default InventoryPage;
