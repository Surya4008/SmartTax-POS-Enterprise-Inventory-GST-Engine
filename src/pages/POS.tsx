import { Search, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { ProductCard } from '../components/pos/ProductCard';
import { Cart } from '../components/pos/Cart';
import { useStore } from '../store/useStore';
import type { Customer } from '../types';

export const POSPage = () => {
    const { products, customers, addCustomer, activeCustomer, setActiveCustomer } = useStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    // Customer Lookup State
    const [customerPhone, setCustomerPhone] = useState('');
    const [showRegister, setShowRegister] = useState(false);
    const [newCustomer, setNewCustomer] = useState({ name: '', email: '' });

    const handleCustomerLookup = () => {
        if (customerPhone.length !== 10) return;
        const found = customers.find(c => c.phone === customerPhone);
        if (found) {
            setActiveCustomer(found);
            setShowRegister(false);
        } else {
            setActiveCustomer(null);
            setShowRegister(true);
        }
    };

    const handleRegisterCustomer = () => {
        if (!newCustomer.name || customerPhone.length !== 10) return;
        const customer: Customer = {
            id: Math.random().toString(36).substr(2, 9),
            name: newCustomer.name,
            phone: customerPhone,
            email: newCustomer.email
        };
        addCustomer(customer);
        setActiveCustomer(customer);
        setShowRegister(false);
        setNewCustomer({ name: '', email: '' });
        setCustomerPhone(''); // Clear lookup field after registration
    };

    const onPhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/\D/g, '').slice(0, 10);
        setCustomerPhone(val);
    };

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-theme(spacing.24))] gap-6">
            {/* Product Area */}
            <div className="flex-1 flex flex-col h-full overflow-hidden">

                {/* Customer Lookup Section - New */}
                <div className="mb-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-center gap-4">
                        <div className="relative flex-1">
                            <input
                                type="text"
                                placeholder="Enter 10-digit Phone..."
                                className="w-full pl-4 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={customerPhone}
                                onChange={onPhoneChange}
                                maxLength={10}
                                onKeyDown={(e) => e.key === 'Enter' && handleCustomerLookup()}
                            />
                            <button
                                onClick={handleCustomerLookup}
                                className={`absolute right-2 top-1/2 -translate-y-1/2 transition-colors ${customerPhone.length === 10 ? 'text-blue-600 hover:text-blue-700' : 'text-slate-300 cursor-not-allowed'}`}
                                disabled={customerPhone.length !== 10}
                            >
                                <Search size={18} />
                            </button>
                        </div>

                        {activeCustomer ? (
                            <div className="flex items-center gap-2 text-emerald-600 font-medium whitespace-nowrap px-4 py-2 bg-emerald-50 rounded-lg">
                                <UserCheck size={18} />
                                <span>{activeCustomer.name}</span>
                                <button onClick={() => { setActiveCustomer(null); setCustomerPhone(''); }} className="text-xs text-slate-400 ml-2 hover:text-red-500">
                                    Clear
                                </button>
                            </div>
                        ) : showRegister ? (
                            <div className="flex items-center gap-2 animate-in fadeIn">
                                <input
                                    type="text"
                                    placeholder="Name (Alphabets only)"
                                    className="border rounded px-3 py-2 w-48"
                                    value={newCustomer.name}
                                    onChange={(e) => {
                                        const val = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                                        setNewCustomer({ ...newCustomer, name: val });
                                    }}
                                />
                                <button
                                    onClick={handleRegisterCustomer}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
                                >
                                    Register
                                </button>
                            </div>
                        ) : (
                            <div className="text-sm text-slate-500 italic">No customer selected</div>
                        )}
                    </div>
                </div>

                {/* Header / Filter */}
                <div className="mb-6 space-y-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat
                                    ? 'bg-slate-900 text-white'
                                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                <div className="flex-1 overflow-y-auto pr-2 pb-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Cart Sidebar (Desktop) */}
            <div className="hidden lg:block w-96 h-full flex-none">
                <Cart />
            </div>

            {/* Mobile Cart Button / Drawer would go here, 
          but for prototype we focus on desktop POS layout primarily, 
          handling mobile via stacking order or separate view if needed. 
          Currently Cart takes full width on mobile if we stack. 
          Actually let's check layout.
          POSPage returns map flex-row on lg.
          On mobile it will stack column. 
      */}
            <div className="lg:hidden h-96 flex-none bg-white rounded-t-xl border-t shadow-2xl">
                <Cart />
            </div>
        </div>
    );
};
