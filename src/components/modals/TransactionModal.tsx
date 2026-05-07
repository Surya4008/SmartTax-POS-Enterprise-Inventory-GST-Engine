import { X, Calendar, User, FileText } from 'lucide-react';
import type { Sale } from '../../types';

interface TransactionModalProps {
    sale: Sale | null;
    onClose: () => void;
}

export const TransactionModal = ({ sale, onClose }: TransactionModalProps) => {
    if (!sale) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[70] p-4 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <FileText size={20} className="text-blue-600" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-lg">Transaction Details</h3>
                            <p className="text-xs text-slate-500 font-mono">{sale.id}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                    >
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                {/* Body */}
                <div className="overflow-y-auto p-6 space-y-6">
                    {/* Meta Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <Calendar size={18} className="text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-500">Date & Time</p>
                                <p className="text-sm font-medium text-slate-900">{new Date(sale.date).toLocaleString()}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <User size={18} className="text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-500">Customer</p>
                                <p className="text-sm font-medium text-slate-900">
                                    {sale.customer ? sale.customer.name : 'Walk-in Customer'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Items Table */}
                    <div>
                        <h4 className="font-semibold text-slate-800 mb-3">Items Purchased</h4>
                        <div className="border border-slate-200 rounded-lg overflow-hidden">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                                    <tr>
                                        <th className="px-4 py-2 font-medium">Item</th>
                                        <th className="px-4 py-2 font-medium text-center">Qty</th>
                                        <th className="px-4 py-2 font-medium text-right">Price</th>
                                        <th className="px-4 py-2 font-medium text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {sale.items.map((item, idx) => (
                                        <tr key={idx}>
                                            <td className="px-4 py-3 font-medium text-slate-900">{item.name}</td>
                                            <td className="px-4 py-3 text-center text-slate-600">{item.quantity}</td>
                                            <td className="px-4 py-3 text-right text-slate-600">₹{item.price.toFixed(2)}</td>
                                            <td className="px-4 py-3 text-right text-slate-900 font-medium">₹{item.total.toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Totals */}
                    <div className="border-t border-slate-100 pt-4 space-y-2">
                        <div className="flex justify-between text-sm text-slate-500">
                            <span>Subtotal</span>
                            <span>₹{sale.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-slate-500">
                            <span>Tax</span>
                            <span>₹{sale.taxTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-emerald-600 pt-2 border-t border-slate-100">
                            <span>Grand Total</span>
                            <span>₹{sale.grandTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
