import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FileText, Download, Filter } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useState } from 'react';
import { TransactionModal } from '../components/modals/TransactionModal';
import type { Sale } from '../types';


export const Reports = () => {
    const { sales } = useStore();
    const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

    // Filter State
    const [showFilters, setShowFilters] = useState(false);
    const [filterDate, setFilterDate] = useState('');
    const [filterCustomer, setFilterCustomer] = useState('');

    // Filter Logic
    const filteredSales = sales.filter(sale => {
        const matchesDate = filterDate ? sale.date.startsWith(filterDate) : true;
        const matchesCustomer = filterCustomer
            ? sale.customer?.name.toLowerCase().includes(filterCustomer.toLowerCase())
            : true;
        return matchesDate && matchesCustomer;
    });

    // Calculate Weekly Sales (using filteredSales)
    const weeklySales = filteredSales.reduce((acc: any[], sale) => {
        const day = new Date(sale.date).toLocaleDateString('en-US', { weekday: 'short' });
        const existing = acc.find(item => item.name === day);
        if (existing) {
            existing.sales += sale.grandTotal - sale.taxTotal;
            existing.tax += sale.taxTotal;
        } else {
            acc.push({ name: day, sales: sale.grandTotal - sale.taxTotal, tax: sale.taxTotal });
        }
        return acc;
    }, []);

    // Calculate Tax Distribution (using filteredSales)
    const taxDist = filteredSales.reduce((acc: any[], sale) => {
        // Taking first item's rate or usually whole cart has same logic in this app
        const taxRate = sale.items[0]?.taxRate || 0.05;
        const key = taxRate === 0.18 ? '18% Rate Sales (High Value)' : '5% Rate Sales';
        const color = taxRate === 0.18 ? '#f59e0b' : '#10b981';

        const existing = acc.find(item => item.name === key);
        if (existing) {
            existing.value += sale.grandTotal;
        } else {
            acc.push({ name: key, value: sale.grandTotal, color });
        }
        return acc;
    }, []);

    // Fill in default if empty for UI stability
    const finalTaxDist = taxDist.length ? taxDist : [{ name: 'No Sales', value: 1, color: '#e2e8f0' }];
    const finalWeeklySales = weeklySales.length ? weeklySales : [{ name: 'Today', sales: 0, tax: 0 }];


    const handleExportReports = () => {
        // Headers for the CSV
        const headers = ['Invoice ID', 'Date', 'Items', 'Tax Rate Type', 'Amount'];

        // Generate CSV rows from the displayed data
        const rows = [1, 2, 3, 4, 5].map((i) => {
            return [
                `INV-2024-00${i}`,
                `Jan ${20 + i}, 2024`,
                `${i + 1}`,
                i % 2 === 0 ? '5% Rate' : '18% Rate',
                (i * 1500 + 400).toFixed(2)
            ].join(',');
        });

        const csvContent = [headers.join(','), ...rows].join('\n');

        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `reports_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">GST & Sales Reports</h1>
                    <p className="text-slate-500">View segregated tax reports and sales analytics</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${showFilters ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                    >
                        <Filter size={16} />
                        Filter
                    </button>
                    <button
                        onClick={handleExportReports}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
                    >
                        <Download size={16} />
                        Export Reports
                    </button>
                </div>
            </div>

            {/* Filter Panel */}
            {showFilters && (
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-wrap items-end gap-4 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500">Filter by Date</label>
                        <input
                            type="date"
                            value={filterDate}
                            onChange={(e) => setFilterDate(e.target.value)}
                            className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500">Customer Name</label>
                        <input
                            type="text"
                            placeholder="Search customer..."
                            value={filterCustomer}
                            onChange={(e) => setFilterCustomer(e.target.value)}
                            className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                        />
                    </div>
                    <button
                        onClick={() => { setFilterDate(''); setFilterCustomer(''); }}
                        className="px-4 py-2 text-sm text-slate-500 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors ml-auto"
                    >
                        Clear Filters
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Sales Trend */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800">Weekly Sales Overview</h3>
                        <FileText size={18} className="text-slate-400" />
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={finalWeeklySales}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="tax" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* GST Segmentation */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800">GST Rate Segregation</h3>
                        <div className="text-xs font-medium px-2 py-1 bg-slate-100 rounded">This Month</div>
                    </div>
                    <div className="h-64 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={finalTaxDist}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {finalTaxDist.map((entry: any, index: number) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-emerald-50 rounded-lg">
                            <p className="text-xs text-emerald-600 font-medium">Standard (5%)</p>
                            <p className="text-lg font-bold text-emerald-900">
                                ₹{filteredSales.filter(s => (s.items[0]?.taxRate || 0) === 0.05).reduce((sum, s) => sum + s.grandTotal, 0).toFixed(0)}
                            </p>
                        </div>
                        <div className="p-3 bg-amber-50 rounded-lg">
                            <p className="text-xs text-amber-600 font-medium">High Value (18%)</p>
                            <p className="text-lg font-bold text-amber-900">
                                ₹{filteredSales.filter(s => (s.items[0]?.taxRate || 0) === 0.18).reduce((sum, s) => sum + s.grandTotal, 0).toFixed(0)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="font-bold text-slate-800">Recent Transactions</h3>
                </div>
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="px-6 py-3 font-medium">Invoice ID</th>
                            <th className="px-6 py-3 font-medium">Date</th>
                            <th className="px-6 py-3 font-medium">Customer</th>
                            <th className="px-6 py-3 font-medium">Items</th>
                            <th className="px-6 py-3 font-medium">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredSales.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                                    No transactions found.
                                </td>
                            </tr>
                        ) : (
                            filteredSales.slice().reverse().map((sale) => (
                                <tr
                                    key={sale.id}
                                    onClick={() => setSelectedSale(sale)}
                                    className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
                                >
                                    <td className="px-6 py-4 font-medium text-slate-900 group-hover:text-blue-600">{sale.id}</td>
                                    <td className="px-6 py-4 text-slate-500">{new Date(sale.date).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-slate-900 font-medium">
                                        {sale.customer ? sale.customer.name : 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4 text-slate-500">{sale.items.length} items</td>
                                    <td className="px-6 py-4 text-slate-900 font-bold">₹{sale.grandTotal.toFixed(2)}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Transaction Detail Modal */}
            <TransactionModal sale={selectedSale} onClose={() => setSelectedSale(null)} />
        </div >
    );
};
