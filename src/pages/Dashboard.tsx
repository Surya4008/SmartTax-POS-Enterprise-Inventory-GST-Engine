import { TrendingUp, ShoppingCart, DollarSign } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';
import { ForecastingWidget } from '../components/dashboard/ForecastingWidget';
import { CustomerInsights } from '../components/dashboard/CustomerInsights';
import { useState } from 'react';
import { TransactionModal } from '../components/modals/TransactionModal';
import type { Sale } from '../types';

export const Dashboard = () => {
    const { currentUser, sales, getTotalProfit } = useStore();
    const [showStaffDetails, setShowStaffDetails] = useState(false);
    const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

    if (currentUser.role === 'staff') {
        const mySales = sales.filter(s => s.createdBy === currentUser.name);
        const myTotal = mySales.reduce((sum, s) => sum + s.grandTotal, 0);

        return (
            <div className="space-y-6 relative">
                {/* Staff Details Modal */}
                {showStaffDetails && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
                        <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
                            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                <h3 className="font-bold text-slate-800 text-lg">My Transactions</h3>
                                <button onClick={() => setShowStaffDetails(false)} className="p-1 hover:bg-slate-200 rounded-full transition-colors">
                                    {/* <X size={20} className="text-slate-500" /> */}
                                    <span className="text-xl font-bold">&times;</span>
                                </button>
                            </div>
                            <div className="overflow-y-auto p-4 space-y-3">
                                {mySales.length === 0 ? (
                                    <div className="text-center py-8 text-slate-400">No transactions found.</div>
                                ) : (
                                    mySales.slice().reverse().map(sale => (
                                        <div
                                            key={sale.id}
                                            onClick={() => setSelectedSale(sale)}
                                            className="flex justify-between items-center p-3 border border-slate-100 rounded-lg hover:border-blue-200 hover:bg-blue-50/20 transition-all cursor-pointer"
                                        >
                                            <div>
                                                <p className="font-bold text-slate-800 text-sm">{sale.id}</p>
                                                <p className="text-xs text-slate-500">{new Date(sale.date).toLocaleString()} • {sale.items.length} Items</p>
                                                {sale.customer && <span className="text-xs text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded mt-1 inline-block">{sale.customer.name}</span>}
                                            </div>
                                            <p className="font-bold text-emerald-600">₹{sale.grandTotal.toFixed(2)}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Detail Modal Layer */}
                <TransactionModal sale={selectedSale} onClose={() => setSelectedSale(null)} />

                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Hello, {currentUser.name}</h1>
                    <p className="text-slate-500">Ready to make some sales?</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div
                        onClick={() => setShowStaffDetails(true)}
                        className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 cursor-pointer hover:shadow-md transition-all group"
                    >
                        <div className="flex justify-between items-start">
                            <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">Personal Sales</h3>
                            <span className="text-xs font-semibold bg-blue-50 text-blue-600 px-2 py-1 rounded">View Details</span>
                        </div>
                        <p className="text-3xl font-bold text-emerald-600">₹{myTotal.toFixed(2)}</p>
                        <p className="text-sm text-slate-500 mt-1">{mySales.length} Transactions</p>
                    </div>
                    <Link to="/pos" className="block bg-blue-600 text-white p-6 rounded-xl shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-3">
                        <ShoppingCart size={24} />
                        <span className="text-xl font-bold">Open POS Terminal</span>
                    </Link>
                </div>
            </div>
        );
    }

    const totalRevenue = sales.reduce((sum, s) => sum + s.grandTotal, 0);
    const totalTransactions = sales.length;
    const avgOrderValue = totalTransactions > 0 ? (totalRevenue / totalTransactions) : 0;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Welcome back, {currentUser.name}</h1>
                    <p className="text-slate-500">Here's what's happening in your store today.</p>
                </div>
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-slate-900">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-slate-500 text-sm font-medium">Total Revenue</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-1">₹{totalRevenue.toFixed(0)}</h3>
                        </div>
                        <div className="p-2 bg-blue-50 rounded-lg">
                            <DollarSign className="text-blue-600" size={24} />
                        </div>
                    </div>
                    <div className="text-sm">
                        <span className="text-emerald-500 font-medium">+12.5%</span>
                        <span className="text-slate-400 ml-1">daily growth</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-emerald-600 text-sm font-bold">Total Profit</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-1">₹{getTotalProfit().toFixed(0)}</h3>
                        </div>
                        <div className="p-2 bg-emerald-50 rounded-lg">
                            <TrendingUp className="text-emerald-600" size={24} />
                        </div>
                    </div>
                    <div className="text-sm">
                        <span className="text-emerald-500 font-medium">10% Margin</span>
                        <span className="text-slate-400 ml-1">fixed markup</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-slate-500 text-sm font-medium">Transactions</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-1">{totalTransactions}</h3>
                        </div>
                        <div className="p-2 bg-purple-50 rounded-lg">
                            <ShoppingCart className="text-purple-600" size={24} />
                        </div>
                    </div>
                    <div className="text-sm">
                        <span className="text-emerald-500 font-medium">+8.2%</span>
                        <span className="text-slate-400 ml-1">from yesterday</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-slate-500 text-sm font-medium">Avg. Order Value</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-1">₹{avgOrderValue.toFixed(0)}</h3>
                        </div>
                        <div className="p-2 bg-amber-50 rounded-lg">
                            <TrendingUp className="text-amber-600" size={24} />
                        </div>
                    </div>
                    <div className="text-sm">
                        <span className="text-rose-500 font-medium">-2.1%</span>
                        <span className="text-slate-400 ml-1">from yesterday</span>
                    </div>
                </div>
            </div>

            {/* AI & Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-96 mt-6">
                <div className="lg:col-span-2 h-full">
                    <ForecastingWidget />
                </div>
                <div className="h-full">
                    <CustomerInsights />
                </div>
            </div>

            {/* Recent Activity (Placeholder for layout balance) */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mt-6">
                <h3 className="font-bold text-slate-800 mb-4">Recent System Alerts</h3>
                <div className="space-y-3">
                    {[1, 2].map(i => (
                        <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                            <p className="text-sm text-slate-600">System automatically updated tax slab for Order #283{i} to 18% (High Value).</p>
                            <span className="text-xs text-slate-400 ml-auto">2m ago</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
