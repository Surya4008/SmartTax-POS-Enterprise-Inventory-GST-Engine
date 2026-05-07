import { Users, AlertCircle, ShoppingBag, ArrowRight } from 'lucide-react';

import { useStore } from '../../store/useStore';

export const CustomerInsights = () => {
    const { sales, customers } = useStore();

    // 1. Find Top Customer (Highest Spend)
    const customerSpend = sales.reduce((acc: any, sale) => {
        if (sale.customer) {
            acc[sale.customer.id] = (acc[sale.customer.id] || 0) + sale.grandTotal;
        }
        return acc;
    }, {});

    // Convert to sorted array
    const sortedCustomers = Object.entries(customerSpend)
        .sort(([, a], [, b]) => (b as number) - (a as number));

    const topCustomerId = sortedCustomers[0]?.[0];
    const topCustomer = customers.find(c => c.id === topCustomerId);

    // 2. Find Most Frequent Category (Simplified from sales items)
    const categoryCounts = sales.flatMap(s => s.items).reduce((acc: any, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
    }, {});

    const topCategory = Object.entries(categoryCounts).sort(([, a], [, b]) => (b as number) - (a as number))[0]?.[0];

    const insights = [
        {
            id: 1,
            type: 'opportunity',
            title: 'High Value Upsell',
            description: topCategory
                ? `Customers buying "${topCategory}" are likely to add accessories.`
                : 'Analysing sales patterns to find upsell opportunities...',
            action: 'Bundle Offer Recommended'
        },
        {
            id: 2,
            type: 'risk',
            title: 'Churn Risk',
            description: '3 high-value customers haven\'t visited in last 30 days.',
            action: 'Send Promo SMS'
        },
        {
            id: 3,
            type: 'trend',
            title: 'Top Customer',
            description: topCustomer
                ? `${topCustomer.name} is your highest spender this week.`
                : 'No sales data to identify top customer yet.',
            action: 'Send Thank You Note'
        }
    ];
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-800">Customer Insights</h3>
                <Users size={18} className="text-slate-400" />
            </div>

            <div className="space-y-4">
                {insights.map((insight) => (
                    <div key={insight.id} className="p-4 rounded-lg bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors group cursor-pointer">
                        <div className="flex items-start gap-3">
                            <div className={`mt-0.5 p-1.5 rounded-full ${insight.type === 'risk' ? 'bg-rose-100 text-rose-600' :
                                insight.type === 'opportunity' ? 'bg-indigo-100 text-indigo-600' : 'bg-amber-100 text-amber-600'
                                }`}>
                                {insight.type === 'risk' ? <AlertCircle size={14} /> :
                                    insight.type === 'opportunity' ? <ShoppingBag size={14} /> : <Users size={14} />}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between">
                                    <h4 className="font-semibold text-slate-900 text-sm">{insight.title}</h4>
                                    <ArrowRight size={14} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                                </div>
                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{insight.description}</p>
                                <div className="mt-2 inline-flex items-center text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                    {insight.action}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
