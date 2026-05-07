import { Trash2, Plus, Minus, ShoppingCart, User } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../utils/cn';
import { useState } from 'react';
import { PaymentModal } from '../modals/PaymentModal';
import { SaleSummaryModal } from '../modals/SaleSummaryModal';

export const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, currentTaxRate, activeCustomer, addSale, currentUser, clearCart, setActiveCustomer } = useStore();
    const { subtotal, taxTotal, grandTotal } = getCartTotal();
    const [showPayment, setShowPayment] = useState(false);
    const [showSummary, setShowSummary] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState<'Cash' | 'Card' | 'UPI' | null>(null);

    const finalizeSale = () => {
        if (!activeCustomer || !selectedMethod) return;

        const invoiceId = `INV-${Date.now().toString().substr(-6)}`;
        const date = new Date().toISOString();

        // defined CSV headers
        const headers = ['Product Name', 'Category', 'Unit Price', 'Quantity', 'Tax Rate', 'Tax Amount', 'Total'];

        // map cart items to CSV rows
        const rows = cart.map(item => [
            `"${item.name.replace(/"/g, '""')}"`, // Escape quotes
            item.category,
            item.price.toFixed(2),
            item.quantity,
            `${(item.taxRate * 100)}%`,
            item.taxAmount.toFixed(2),
            item.total.toFixed(2)
        ]);

        // Add summary rows at the bottom
        const summaryRows = [
            [],
            ['Customer Details'],
            ['Name', activeCustomer.name],
            ['Phone', activeCustomer.phone],
            ['Payment Method', selectedMethod],
            [],
            ['', '', '', '', 'Subtotal', '', subtotal.toFixed(2)],
            ['', '', '', '', 'Tax Total', '', taxTotal.toFixed(2)],
            ['', '', '', '', 'Grand Total', '', grandTotal.toFixed(2)]
        ];

        const csvContent = [
            `Invoice ID: ${invoiceId}, Date: ${new Date().toLocaleDateString()}`,
            headers.join(','),
            ...rows.map(row => row.join(',')),
            ...summaryRows.map(row => row.join(','))
        ].join('\n');

        // Calculate profit for this sale
        const totalProfit = cart.reduce((sum, item) => {
            return sum + ((item.price - item.costPrice) * item.quantity);
        }, 0);

        // Record Sale in Store
        addSale({
            id: invoiceId,
            items: cart,
            subtotal,
            taxTotal,
            grandTotal,
            totalProfit,
            paymentMethod: selectedMethod,
            date,
            customer: activeCustomer,
            createdBy: currentUser.name
        });

        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `challan_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Cleanup after iteration
        clearCart();
        setActiveCustomer(null);
        setShowSummary(false);
        setSelectedMethod(null);
    };

    return (
        <div className="flex flex-col h-full bg-white border-l border-slate-200 shadow-xl w-full">
            <div className="p-4 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-2">
                    <ShoppingCart className="text-blue-600" size={20} />
                    <h2 className="text-lg font-bold text-slate-800">Current Order</h2>
                </div>
                {activeCustomer ? (
                    <div className="mt-2 flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-100">
                        <User size={14} />
                        <span className="font-medium">{activeCustomer.name}</span>
                        <span className="text-slate-400">|</span>
                        <span className="text-slate-500">{activeCustomer.phone}</span>
                    </div>
                ) : (
                    <div className="mt-2 text-sm text-amber-600 bg-amber-50 px-3 py-1.5 rounded-md border border-amber-100 flex items-center gap-2">
                        <User size={14} />
                        <span>No customer selected</span>
                    </div>
                )}
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                        <ShoppingCart size={48} className="opacity-20" />
                        <p>Your cart is empty</p>
                    </div>
                ) : (
                    cart.map((item) => (
                        <div key={item.id} className="flex gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100 group hover:border-blue-100 transition-colors">
                            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md bg-white" />
                            <div className="flex-1">
                                <h4 className="font-medium text-slate-900 text-sm line-clamp-1">{item.name}</h4>
                                <p className="text-xs text-slate-500">₹{item.price}</p>
                                <div className="flex justify-between items-center mt-2">
                                    <div className="flex items-center gap-2 bg-white rounded-md border border-slate-200 p-0.5">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="p-1 hover:bg-slate-100 rounded text-slate-600"
                                        >
                                            <Minus size={12} />
                                        </button>
                                        <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1 hover:bg-slate-100 rounded text-slate-600"
                                        >
                                            <Plus size={12} />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-1.5 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
                {/* Tax Slab Indicator */}
                <div className={cn(
                    "text-xs px-3 py-2 rounded-md font-medium flex justify-between items-center border",
                    currentTaxRate === 0.18
                        ? "bg-amber-50 text-amber-900 border-amber-200"
                        : "bg-emerald-50 text-emerald-900 border-emerald-200"
                )}>
                    <span>Applied GST Rate:</span>
                    <span>{currentTaxRate * 100}% {currentTaxRate === 0.18 ? '(High Value > ₹200,000)' : '(Standard)'}</span>
                </div>

                <div className="space-y-1 text-sm text-slate-600">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Tax ({currentTaxRate * 100}%)</span>
                        <span>₹{taxTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg text-slate-900 pt-2 border-t border-slate-200">
                        <span>Total</span>
                        <span>₹{grandTotal.toFixed(2)}</span>
                    </div>
                </div>

                <button
                    onClick={() => setShowPayment(true)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold shadow-lg shadow-blue-900/10 active:scale-95 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={cart.length === 0 || !activeCustomer}
                    title={!activeCustomer ? "Select a customer to checkout" : ""}
                >
                    {activeCustomer ? "Checkout & Pay" : "Select Customer to Checkout"}
                </button>

                {showPayment && (
                    <PaymentModal
                        total={grandTotal}
                        onSelect={(method) => {
                            setSelectedMethod(method);
                            setShowPayment(false);
                            setShowSummary(true);
                        }}
                        onClose={() => setShowPayment(false)}
                    />
                )}

                {showSummary && selectedMethod && (
                    <SaleSummaryModal
                        items={cart}
                        subtotal={subtotal}
                        taxTotal={taxTotal}
                        grandTotal={grandTotal}
                        paymentMethod={selectedMethod}
                        customer={activeCustomer}
                        onFinalize={finalizeSale}
                        onClose={() => setShowSummary(false)}
                    />
                )}
            </div>
        </div>
    );
};
