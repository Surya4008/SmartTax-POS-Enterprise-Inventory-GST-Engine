import { X, CheckCircle2, ShoppingBag, CreditCard, Banknote, Smartphone } from 'lucide-react';
import type { CartItem, Customer } from '../../types';

interface SaleSummaryModalProps {
    items: CartItem[];
    subtotal: number;
    taxTotal: number;
    grandTotal: number;
    paymentMethod: 'Cash' | 'Card' | 'UPI';
    customer: Customer | null;
    onFinalize: () => void;
    onClose: () => void;
}

export const SaleSummaryModal = ({
    items,
    subtotal,
    taxTotal,
    grandTotal,
    paymentMethod,
    customer,
    onFinalize,
    onClose
}: SaleSummaryModalProps) => {
    const PaymentIcon = {
        'Cash': Banknote,
        'Card': CreditCard,
        'UPI': Smartphone
    }[paymentMethod];

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[80] p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in duration-200 flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="text-emerald-500" size={24} />
                        <h3 className="font-bold text-slate-800 text-lg">Sale Summary</h3>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto space-y-6">
                    {/* Payment Status */}
                    <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-500 text-white rounded-lg">
                                <PaymentIcon size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider">Payment Confirmed</p>
                                <p className="font-bold text-emerald-900">{paymentMethod} Payment</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-emerald-600 font-medium">Total Paid</p>
                            <p className="text-xl font-black text-emerald-900">₹{grandTotal.toFixed(2)}</p>
                        </div>
                    </div>

                    {/* Customer Info */}
                    {customer && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-slate-50 rounded-lg">
                                <p className="text-[10px] text-slate-500 uppercase font-bold">Customer Name</p>
                                <p className="font-medium text-slate-900">{customer.name}</p>
                            </div>
                            <div className="p-3 bg-slate-50 rounded-lg">
                                <p className="text-[10px] text-slate-500 uppercase font-bold">Phone Number</p>
                                <p className="font-medium text-slate-900">{customer.phone}</p>
                            </div>
                        </div>
                    )}

                    {/* Items List */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <ShoppingBag size={16} className="text-slate-400" />
                            <h4 className="font-bold text-slate-700 text-sm">Purchase Items ({items.length})</h4>
                        </div>
                        <div className="border border-slate-100 rounded-xl overflow-hidden">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-500">
                                    <tr>
                                        <th className="px-4 py-2 font-bold uppercase text-[10px]">Item</th>
                                        <th className="px-4 py-2 font-bold uppercase text-[10px] text-center">Qty</th>
                                        <th className="px-4 py-2 font-bold uppercase text-[10px] text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {items.map((item, idx) => (
                                        <tr key={idx}>
                                            <td className="px-4 py-3 font-medium text-slate-800">{item.name}</td>
                                            <td className="px-4 py-3 text-center text-slate-600">{item.quantity}</td>
                                            <td className="px-4 py-3 text-right font-bold text-slate-900">₹{item.total.toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Financial Summary */}
                    <div className="pt-4 border-t border-slate-100 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Subtotal</span>
                            <span className="font-medium text-slate-900">₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Tax Total</span>
                            <span className="font-medium text-slate-900">₹{taxTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 bg-slate-50 border-t border-slate-100">
                    <button
                        onClick={onFinalize}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                        Print Challan & Complete Sale
                    </button>
                    <p className="text-center text-[10px] text-slate-400 mt-3">This action will generate the invoice and clear the current cart.</p>
                </div>
            </div>
        </div>
    );
};
