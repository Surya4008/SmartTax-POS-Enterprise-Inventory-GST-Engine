import type { Product } from '../types';

// Helper to generate random price between min and max (rounded to nearest 10)
const randomPrice = (min: number, max: number) => {
    return Math.round((Math.floor(Math.random() * (max - min + 1)) + min) / 10) * 10;
};

// Base products to generate variations from
const categories = [
    { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?auto=format&fit=crop&q=80&w=300' },
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=300' },
    { name: 'Home', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&q=80&w=300' },
    { name: 'Sports', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=300' },
    { name: 'Books', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=300' }
];

const productNames = [
    'Premium', 'Deluxe', 'Standard', 'Pro', 'Ultra', 'Max', 'Lite', 'Essential', 'Classic', 'Modern'
];

const items = [
    'Widget', 'Gadget', 'Device', 'Tool', 'Kit', 'Pack', 'Set', 'Bundle', 'Unit', 'System'
];

// Generate 100 products
const generatedProducts: Product[] = Array.from({ length: 100 }, (_, i) => {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const nameStr = `${productNames[Math.floor(Math.random() * productNames.length)]} ${items[Math.floor(Math.random() * items.length)]} ${Math.floor(Math.random() * 1000)}`;
    const costPrice = randomPrice(500, 45000);

    return {
        id: (i + 1).toString(),
        name: nameStr,
        costPrice: costPrice,
        price: Math.round(costPrice * 1.10), // 10% Profit
        category: category.name,
        description: `High quality ${nameStr} for your daily needs.`,
        image: category.image,
        stock: Math.floor(Math.random() * 50) + 10 // 10-60 stock
    };
});

// Add some specific fixed products for better demo
const fixedProducts: Product[] = [
    {
        id: '101',
        name: 'Wireless Noise Cancelling Headphones',
        costPrice: 13600,
        price: 15000,
        category: 'Electronics',
        description: 'Premium active noise cancelling headphones with 30h battery life.',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=300',
        stock: 25
    },
    {
        id: '102',
        name: 'Smart Watch Series 7',
        costPrice: 40900,
        price: 45000,
        category: 'Electronics',
        description: 'Advanced health monitoring, GPS, and cellular connectivity.',
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=300',
        stock: 12
    },
    {
        id: '103',
        name: 'Mechanical Gaming Keyboard',
        costPrice: 7700,
        price: 8500,
        category: 'Electronics',
        description: 'RGB backlit mechanical keyboard with tactile switches.',
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=300',
        stock: 40
    }
];

export const products: Product[] = [...fixedProducts, ...generatedProducts];
