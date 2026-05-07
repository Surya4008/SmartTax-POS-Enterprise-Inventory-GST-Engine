import { X, Banknote, CreditCard, Smartphone } from 'lucide-react';

interface PaymentModalProps {
    total: number;
    onSelect: (method: 'Cash' | 'Card' | 'UPI') => void;
    onClose: () => void;
}

export const PaymentModal = ({ total, onSelect, onClose }: PaymentModalProps) => {
    const methods = [
        { id: 'Cash', label: 'Cash', icon: Banknote, color: 'text-emerald-600', bg: 'bg-emerald-50', hover: 'hover:border-emerald-200 hover:bg-emerald-100/50' },
        { id: 'Card', label: 'Credit/Debit Card', icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-50', hover: 'hover:border-blue-200 hover:bg-blue-100/50' },
        { id: 'UPI', label: 'UPI / Scan', icon: Smartphone, color: 'text-purple-600', bg: 'bg-purple-50', hover: 'hover:border-purple-200 hover:bg-purple-100/50' }
    ] as const;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[80] p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200">
                {/* Header */}
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-bold text-slate-800 text-lg">Select Payment Method</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                    <div className="bg-slate-900 rounded-xl p-6 text-center text-white mb-6">
                        <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Payable Amount</p>
                        <h2 className="text-4xl font-black">₹{total.toFixed(2)}</h2>
                    </div>

                    <div className="grid gap-3">
                        {methods.map((method) => (
                            <button
                                key={method.id}
                                onClick={() => onSelect(method.id)}
                                className={`flex items-center gap-4 p-4 border border-slate-100 rounded-xl transition-all group ${method.hover}`}
                            >
                                <div className={`p-3 rounded-lg ${method.bg} ${method.color} group-hover:scale-110 transition-transform`}>
                                    <method.icon size={24} />
                                </div>
                                <div className="text-left">
                                    <p className="font-bold text-slate-800">{method.label}</p>
                                    <p className="text-xs text-slate-500">Fast & Secure</p>
                                </div>
                                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-full bg-white" />
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 bg-slate-50 text-center">
                    <p className="text-xs text-slate-400">By selecting a method, you agree to generate the invoice.</p>
                </div>
            </div>
        </div>
    );
};
