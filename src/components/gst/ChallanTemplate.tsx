import React from 'react';
import type { CartItem } from '../../types';

interface ChallanProps {
    cart: CartItem[];
    invoiceId: string;
    date: string;
    taxRate: number;
}

export const ChallanTemplate = React.forwardRef<HTMLDivElement, ChallanProps>((props, ref) => {
    const { cart, invoiceId, date, taxRate } = props;

    // We will simulate dual copy by rendering the same Challan twice on one page.

    const SingleChallan = ({ title }: { title: string }) => {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const taxTotal = cart.reduce((sum, item) => sum + item.taxAmount, 0);
        const grandTotal = subtotal + taxTotal;

        return (
            <div className="p-8 border border-slate-300 h-full flex flex-col text-sm">
                {/* Header */}
                <div className="flex justify-between items-start border-b border-slate-900 pb-4 mb-4">
                    <div>
                        <h1 className="text-2xl font-bold uppercase">SmartTax POS</h1>
                        <p>Electronics Store</p>
                        <p>123 Tech Park, Innovation City</p>
                        <p>GSTIN: 29AAAAA0000A1Z5</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-xl font-bold uppercase text-slate-500">{title}</h2>
                        <p>Invoice #: {invoiceId}</p>
                        <p>Date: {date}</p>
                    </div>
                </div>

                {/* Table */}
                <div className="flex-1">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-300">
                                <th className="py-2">Item</th>
                                <th className="py-2 text-center">Qty</th>
                                <th className="py-2 text-right">Price</th>
                                <th className="py-2 text-right">Tax ({taxRate * 100}%)</th>
                                <th className="py-2 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cart.map((item) => (
                                <tr key={item.id} className="border-b border-slate-100">
                                    <td className="py-2">{item.name}</td>
                                    <td className="py-2 text-center">{item.quantity}</td>
                                    <td className="py-2 text-right">${item.price.toFixed(2)}</td>
                                    <td className="py-2 text-right">${item.taxAmount.toFixed(2)}</td>
                                    <td className="py-2 text-right">${item.total.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Totals */}
                <div className="border-t border-slate-900 pt-4 mt-4">
                    <div className="flex justify-end gap-8">
                        <div className="text-right">
                            <p>Subtotal:</p>
                            <p>CGST ({(taxRate * 100) / 2}%):</p>
                            <p>SGST ({(taxRate * 100) / 2}%):</p>
                            <p className="font-bold text-lg mt-2">Grand Total:</p>
                        </div>
                        <div className="text-right font-medium">
                            <p>${subtotal.toFixed(2)}</p>
                            <p>${(taxTotal / 2).toFixed(2)}</p>
                            <p>${(taxTotal / 2).toFixed(2)}</p>
                            <p className="font-bold text-lg mt-2">${grandTotal.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-center text-xs text-slate-500">
                    <p>Thank you for shopping with us!</p>
                    <p>This is a computer generated invoice.</p>
                </div>
            </div>
        );
    };

    return (
        <div ref={ref} className="w-full bg-white print:p-0">
            <div className="flex flex-col gap-8 print:gap-4 h-full">
                <div className="h-[50vh] flex flex-col">
                    <SingleChallan title="Customer Copy" />
                </div>
                <div className="border-b-2 border-dashed border-slate-300 my-4 print:block hidden" />
                <div className="h-[50vh] flex flex-col">
                    <SingleChallan title="Store Copy" />
                </div>
            </div>
        </div>
    );
});

ChallanTemplate.displayName = 'ChallanTemplate';
