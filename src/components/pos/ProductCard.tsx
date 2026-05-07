import { Plus } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../store/useStore';

interface ProductCardProps {
    product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
    const addToCart = useStore((state) => state.addToCart);

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group border border-slate-100">
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>

            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">{product.category}</p>
                        <h3 className="font-semibold text-slate-800 line-clamp-1">{product.name}</h3>
                    </div>
                </div>

                <p className="text-xs text-slate-500 mb-4 line-clamp-2">{product.description}</p>

                <div className="flex items-center justify-between mt-3">
                    <span className="text-xl font-bold text-slate-900">₹{product.price}</span>
                    <div className="flex flex-col items-end">
                        <span className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${product.stock > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                        </span>
                        <button
                            onClick={() => addToCart(product)}
                            disabled={product.stock <= 0}
                            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 active:scale-95"
                        >
                            <Plus size={16} />
                            Add
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
