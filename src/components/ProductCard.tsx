import { MapPin, ArrowRight, Percent, Award } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  onViewDetails: (product: Product) => void;
}

export const formatFCFA = (num: number) => {
  return new Intl.NumberFormat('fr-FR').format(num) + ' FCFA';
};

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  // Calculate discount percentage for wholesale
  const discountPercent = Math.round(((product.retailPrice - product.wholesalePrice) / product.retailPrice) * 100);

  return (
    <div 
      id={`product-card-${product.id}`}
      className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Category & Rating Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
          <span className="bg-white/95 backdrop-blur-md text-[#1a1a10] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm border border-gray-100">
            {product.category === 'mode' && '👗 Mode africaine'}
            {product.category === 'alimentation' && '🍯 Bio & Alimentation'}
            {product.category === 'artisanat' && '🏺 Artisanat d\'art'}
            {product.category === 'technologie' && '⚙️ Tech & Innovation'}
          </span>
          <span className="bg-emerald-600/95 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1 shadow-sm w-fit">
            <Percent className="w-3 h-3" />
            Vente en Gros incluse
          </span>
        </div>

        {/* Wholesale Super Discount Badge */}
        <div className="absolute top-4 right-4 bg-orange-600 text-white font-bold text-xs px-2.5 py-1.5 rounded-xl shadow-lg shadow-orange-600/20 flex flex-col items-center">
          <span>-{discountPercent}%</span>
          <span className="text-[7px] uppercase tracking-widest font-semibold">En Gros</span>
        </div>

        {/* Stock warning if low or Pre-order tag */}
        {product.description.toLowerCase().includes('sur commande') ? (
          <div className="absolute bottom-3 left-3 bg-indigo-600/95 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wide flex items-center gap-1 shadow-sm border border-indigo-500/20">
            ⏰ Sur Commande (1 semaine)
          </div>
        ) : product.stock < 150 && (
          <div className="absolute bottom-3 left-3 bg-red-600/90 backdrop-blur-sm text-white px-2 py-0.5 rounded-md text-[9px] font-medium uppercase tracking-wide">
            Stock Réservé : {product.stock} pcs
          </div>
        )}
      </div>

      {/* Product Information Body */}
      <div className="p-6 flex flex-col flex-grow">
        
        {/* Creator Identity Bar */}
        <div className="flex items-center gap-2 mb-3">
          <img 
            src={product.creator.image} 
            alt={product.creator.name} 
            className="w-6 h-6 rounded-full object-cover ring-1 ring-amber-500/20"
          />
          <div className="text-[10px] text-gray-500">
            Par <span className="font-semibold text-gray-800">{product.creator.businessName}</span> 
          </div>
          <div className="ml-auto flex items-center gap-0.5 text-gray-400 text-[10px]">
            <MapPin className="w-3 h-3 text-orange-600" />
            <span className="truncate max-w-[80px]">{product.creator.location.split(',')[0]}</span>
          </div>
        </div>

        <h3 className="font-heading text-base font-bold text-[#1a1a10] line-clamp-1 group-hover:text-orange-600 transition mb-2">
          {product.name}
        </h3>
        
        <p className="text-xs text-gray-500 line-clamp-2 h-8 mb-4">
          {product.description}
        </p>

        {/* Pricing Segment */}
        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
          <div>
            <span className="block text-[9px] text-gray-400 font-bold uppercase tracking-wider">
              Prix Détail
            </span>
            <span className="font-heading text-sm font-bold text-gray-700">
              {formatFCFA(product.retailPrice)}
            </span>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/10 px-3 py-1.5 rounded-xl text-right">
            <span className="block text-[9px] text-amber-800 font-bold uppercase tracking-wider flex items-center justify-end gap-1">
              <Award className="w-2.5 h-2.5" /> Prix Gros (min {product.wholesaleMinQty} pcs)
            </span>
            <span className="font-heading text-sm font-extrabold text-[#d97706]">
              {formatFCFA(product.wholesalePrice)}
            </span>
          </div>
        </div>

        {/* View Details Click Action */}
        <button
          id={`view-btn-${product.id}`}
          onClick={() => onViewDetails(product)}
          className="mt-4 w-full bg-amber-500/10 hover:bg-orange-600 text-orange-700 hover:text-white border border-transparent font-medium py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
        >
          Commander / Voir les prix
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

      </div>
    </div>
  );
}
