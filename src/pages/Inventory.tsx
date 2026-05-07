import { Package, TrendingUp, ArrowUpDown } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Inventory = () => {
    const { products, sales } = useStore();

    // Calculate total sold for each product
    const getSoldQuantity = (productId: string) => {
        return sales.reduce((total, sale) => {
            const item = sale.items.find(i => i.id === productId);
            return total + (item ? item.quantity : 0);
        }, 0);
    };

    const inventoryStats = [
        {
            label: 'Total Products',
            value: products.length,
            icon: Package,
            color: 'text-blue-600',
            bg: 'bg-blue-50'
        },
        {
            label: 'Low Stock Items',
            value: products.filter(p => p.stock > 0 && p.stock < 10).length,
            icon: TrendingUp,
            color: 'text-amber-600',
            bg: 'bg-amber-50'
        },
        {
            label: 'Out of Stock',
            value: products.filter(p => p.stock === 0).length,
            icon: Package,
            color: 'text-rose-600',
            bg: 'bg-rose-50'
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Inventory Management</h1>
                    <p className="text-slate-500">Track stock levels, pricing, and sales performance</p>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {inventoryStats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</h3>
                            </div>
                            <div className={`p-2 rounded-lg ${stat.bg}`}>
                                <stat.icon className={stat.color} size={20} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Inventory Table */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-bold text-slate-800">Product Catalog & Stock</h3>
                    <div className="flex gap-2">
                        <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
                            <ArrowUpDown size={14} />
                            Sort By Stock
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold uppercase tracking-wider">Product</th>
                                <th className="px-6 py-4 font-semibold uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-right">Cost Price</th>
                                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-right">Selling Price</th>
                                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-center">Remaining</th>
                                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-center">Sold</th>
                                <th className="px-6 py-4 font-semibold uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {products.map((product) => {
                                const sold = getSoldQuantity(product.id);
                                return (
                                    <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img src={product.image} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                                                <span className="font-medium text-slate-900">{product.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500">{product.category}</td>
                                        <td className="px-6 py-4 text-right text-slate-600">₹{product.costPrice.toFixed(0)}</td>
                                        <td className="px-6 py-4 text-right font-bold text-slate-900 border-r border-slate-50">₹{product.price.toFixed(0)}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`font-bold ${product.stock < 10 ? 'text-rose-600' : 'text-slate-900'}`}>
                                                {product.stock}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center font-medium text-blue-600 bg-blue-50/30">{sold}</td>
                                        <td className="px-6 py-4">
                                            {product.stock === 0 ? (
                                                <span className="px-2 py-1 bg-rose-100 text-rose-700 text-[10px] font-bold rounded-full uppercase">Out of Stock</span>
                                            ) : product.stock < 10 ? (
                                                <span className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full uppercase">Low Stock</span>
                                            ) : (
                                                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full uppercase">Available</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
