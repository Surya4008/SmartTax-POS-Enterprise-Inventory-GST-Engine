import { create } from 'zustand';
import type { CartItem, Customer, Product, Sale } from '../types';
import { products as initialProducts } from '../data/products';

interface StoreState {
    cart: CartItem[];
    products: Product[]; // Dynamic product list with stock
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getCartTotal: () => { subtotal: number; taxTotal: number; grandTotal: number };

    sales: Sale[];
    addSale: (sale: Sale) => void;

    // User & Customer logic
    currentUser: { name: string; role: 'admin' | 'staff' };
    setUserRole: (role: 'admin' | 'staff') => void;
    customers: Customer[];
    addCustomer: (customer: Customer) => void;
    activeCustomer: Customer | null;
    setActiveCustomer: (customer: Customer | null) => void;

    // Tax logic helpers
    currentTaxRate: number; // 0.05 or 0.18 based on threshold

    // Helpers
    updateStock: (productId: string, quantity: number) => void;
    getTotalProfit: () => number;
}

export const useStore = create<StoreState>((set, get) => ({
    cart: [],
    products: initialProducts,
    sales: [],
    currentUser: { name: 'Mr. Sharma', role: 'admin' }, // Default to admin for dev
    customers: [
    ],
    activeCustomer: null,
    currentTaxRate: 0.05,

    addToCart: (product) => {
        set((state) => {
            const productInStock = state.products.find(p => p.id === product.id);
            if (!productInStock || productInStock.stock <= 0) return state;

            const existing = state.cart.find((item) => item.id === product.id);
            let newCart;
            let newProducts = state.products; // Initialize newProducts

            if (existing) {
                // Check if we have enough stock for one more
                if (existing.quantity >= productInStock.stock) return state;

                newCart = state.cart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                newCart = [...state.cart, { ...product, quantity: 1, taxRate: 0.05, taxAmount: 0, total: 0 }];
            }

            // Real-time stock decrement
            newProducts = state.products.map(p =>
                p.id === product.id ? { ...p, stock: p.stock - 1 } : p
            );

            const totals = calculateCartTotals(newCart);
            return {
                ...totals,
                products: newProducts
            };
        });
    },

    removeFromCart: (productId) => {
        set((state) => {
            const itemToRemove = state.cart.find(item => item.id === productId);
            if (!itemToRemove) return state;

            const newCart = state.cart.filter((item) => item.id !== productId);

            // Real-time stock increment back
            const newProducts = state.products.map(p =>
                p.id === productId ? { ...p, stock: p.stock + itemToRemove.quantity } : p
            );

            const totals = calculateCartTotals(newCart);
            return {
                ...totals,
                products: newProducts
            };
        });
    },

    updateQuantity: (productId, quantity) => {
        set((state) => {
            const item = state.cart.find(i => i.id === productId);
            const product = state.products.find(p => p.id === productId);
            if (!item || !product) return state;

            const diff = quantity - item.quantity;

            // If increasing, check if stock is available
            if (diff > 0 && product.stock < diff) return state;

            if (quantity <= 0) {
                const newCart = state.cart.filter((item) => item.id !== productId);
                const newProducts = state.products.map(p =>
                    p.id === productId ? { ...p, stock: p.stock + item.quantity } : p
                );
                const totals = calculateCartTotals(newCart);
                return { ...totals, products: newProducts };
            }

            const newCart = state.cart.map((item) =>
                item.id === productId ? { ...item, quantity } : item
            );

            const newProducts = state.products.map(p =>
                p.id === productId ? { ...p, stock: p.stock - diff } : p
            );

            const totals = calculateCartTotals(newCart);
            return {
                ...totals,
                products: newProducts
            };
        });
    },

    clearCart: () => set({ cart: [], currentTaxRate: 0.05 }),



    addSale: (sale) => set((state) => ({
        sales: [...state.sales, sale]
    })),

    setUserRole: (role) => set((state) => ({
        currentUser: { ...state.currentUser, role }
    })),

    addCustomer: (customer) => set((state) => ({
        customers: [...state.customers, customer]
    })),

    setActiveCustomer: (customer) => set({ activeCustomer: customer }),

    getCartTotal: () => {
        const { cart } = get();
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const taxTotal = cart.reduce((sum, item) => sum + item.taxAmount, 0);
        return {
            subtotal,
            taxTotal,
            grandTotal: subtotal + taxTotal
        };
    },

    updateStock: (productId, quantity) => set((state) => ({
        products: state.products.map(p => p.id === productId ? { ...p, stock: quantity } : p)
    })),

    getTotalProfit: () => {
        const { sales } = get();
        return sales.reduce((sum, s) => sum + s.totalProfit, 0);
    }
}));

// Helper to recalculate taxes based on threshold
const calculateCartTotals = (cart: CartItem[]) => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Tax Logic: If subtotal > 2500, use 18%, else 5%
    // The prompt says "As a customer's cart crosses the $2,500 threshold, the system automatically shifts from 5% to 18% GST"
    const newTaxRate = subtotal > 2500 ? 0.18 : 0.05;

    const updatedCart = cart.map((item) => {
        const itemTotal = item.price * item.quantity;
        const taxAmount = itemTotal * newTaxRate;
        return {
            ...item,
            taxRate: newTaxRate,
            taxAmount: taxAmount,
            total: itemTotal + taxAmount
        };
    });

    return {
        cart: updatedCart,
        currentTaxRate: newTaxRate
    };
};
