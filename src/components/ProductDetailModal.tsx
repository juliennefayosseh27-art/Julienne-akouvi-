import { useState, useEffect } from 'react';
import { X, ShoppingBag, MapPin, Sparkles, AlertCircle, TrendingDown, Share2 } from 'lucide-react';
import { Product } from '../types';
import { formatFCFA } from './ProductCard';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, isWholesale: boolean) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [isWholesale, setIsWholesale] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [shareFeedback, setShareFeedback] = useState(false);

  // Default quantity changes based on wholesale selection
  useEffect(() => {
    if (product) {
      if (isWholesale) {
        setQuantity((prev) => Math.max(prev, product.wholesaleMinQty));
      } else {
        // If they toggle back, they can keep their qty or drop back to 1 if it was just minimum
        if (quantity >= product.wholesaleMinQty) {
          // let them stay, but they get the wholesale pricing automatically
        } else {
          setQuantity(1);
        }
      }
    }
  }, [isWholesale, product]);

  if (!product) return null;

  // Auto-upgrade to wholesale pricing if quantity reaches or exceeds the wholesale threshold
  const autoUpgraded = quantity >= product.wholesaleMinQty;
  const activeWholesaleState = isWholesale || autoUpgraded;

  const currentUnitPrice = activeWholesaleState ? product.wholesalePrice : product.retailPrice;
  const totalPrice = currentUnitPrice * quantity;
  const regularTotalPrice = product.retailPrice * quantity;
  const savings = activeWholesaleState ? regularTotalPrice - totalPrice : 0;

  const handleQtyChange = (val: number) => {
    if (val < 1) return;
    setQuantity(val);
    
    // Automatically switch toggle to true if they increase beyond threshold
    if (val >= product.wholesaleMinQty && !isWholesale) {
      // triggers automatic pricing banner
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity, activeWholesaleState);
    onClose();
  };

  const shareProduct = () => {
    setShareFeedback(true);
    setTimeout(() => setShareFeedback(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        id="modal-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-[#1a1a10]/50 backdrop-blur-sm transition-opacity"
      ></div>

      {/* Modal Container */}
      <div 
        id={`product-detail-modal-${product.id}`}
        className="relative bg-[#fcfbf9] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 flex flex-col md:flex-row z-10 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 bg-white hover:bg-orange-50 text-gray-700 hover:text-orange-600 p-2 rounded-full border border-gray-100 shadow transition duration-200"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left column: High-fidelity image and brand card */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between bg-white border-r border-gray-100">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gray-50 shadow-inner">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {activeWholesaleState && (
              <div className="absolute top-4 right-4 bg-orange-600 text-white font-bold text-xs px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1">
                <TrendingDown className="w-3.5 h-3.5" />
                Tarif Gros Activé !
              </div>
            )}
          </div>

          {/* Entrepreneur Narrative Box */}
          <div className="mt-6 bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-2xl p-5 border border-amber-500/10">
            <div className="flex items-start gap-4">
              <img
                src={product.creator.image}
                alt={product.creator.name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-500/30 shadow-md flex-shrink-0"
              />
              <div>
                <span className="bg-amber-100 text-[#b45309] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit mb-1">
                  Jeune Entrepreneur d'Afrique
                </span>
                <h4 className="font-heading text-sm font-bold text-gray-900">
                  {product.creator.name}
                </h4>
                <p className="text-[10px] text-gray-500 flex items-center gap-1 mb-2">
                  <MapPin className="w-3 h-3 text-orange-600" />
                  {product.creator.location} | <span className="font-semibold text-orange-700">{product.creator.businessName}</span>
                </p>
                <p className="text-xs text-gray-600 italic leading-relaxed">
                  "{product.creator.bio}"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Form & Interactive Pricing Panel */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
          <div>
            {/* Header titles */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-bold tracking-widest text-orange-600 uppercase">
                {product.category}
              </span>
              <span className="text-gray-300">•</span>
              <span className="text-[10px] text-gray-500 flex items-center gap-1 font-semibold">
                ⭐ {product.rating} / 5</span>
            </div>
            
            <h2 className="font-heading text-xl md:text-2xl font-bold text-[#1a1a10] leading-tight mb-3">
              {product.name}
            </h2>

            <p className="text-xs text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Type Choice Selection Widget: Gros vs Détail */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Type de Commande
              </label>
              
              <div className="grid grid-cols-2 gap-3">
                {/* Detail option button */}
                <button
                  onClick={() => setIsWholesale(false)}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                    !activeWholesaleState
                      ? 'border-orange-600 bg-orange-50/30 ring-1 ring-orange-600'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <span className="block text-xs font-bold text-[#1a1a10]">🛒 En Détail</span>
                  <span className="block text-[10px] text-gray-500 mt-0.5">Pour usage personnel ou échantillon</span>
                  <span className="block font-heading text-xs font-extrabold text-[#1a1a10] mt-2">
                    {formatFCFA(product.retailPrice)} / pc
                  </span>
                </button>

                {/* Wholesale option button */}
                <button
                  onClick={() => setIsWholesale(true)}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all relative overflow-hidden ${
                    activeWholesaleState
                      ? 'border-orange-600 bg-orange-50/30 ring-1 ring-orange-600'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="absolute top-0 right-0 bg-orange-600 text-[8px] font-bold text-white px-2 py-0.5 rounded-bl-lg">
                    REVENDEURS
                  </div>
                  <span className="block text-xs font-bold text-[#1a1a10]">🏬 En Gros</span>
                  <span className="block text-[10px] text-gray-500 mt-0.5">Minimun : {product.wholesaleMinQty} pièces</span>
                  <span className="block font-heading text-xs font-extrabold text-orange-600 mt-2">
                    {formatFCFA(product.wholesalePrice)} / pc
                  </span>
                </button>
              </div>
            </div>

            {/* Quantity Selector Section */}
            <div className="mb-6 bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Quantité de commande
                </span>
                {isWholesale && (
                  <span className="text-[10px] font-semibold text-orange-600 bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-md">
                    Seuil Gros requis : {product.wholesaleMinQty}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleQtyChange(quantity - 1)}
                  disabled={isWholesale ? quantity <= product.wholesaleMinQty : quantity <= 1}
                  className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-bold text-gray-700 disabled:opacity-40 hover:bg-gray-100 cursor-pointer text-lg"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (!isNaN(val)) handleQtyChange(val);
                  }}
                  className="w-20 h-10 bg-white border border-gray-200 rounded-xl text-center font-bold text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
                <button
                  onClick={() => handleQtyChange(quantity + 1)}
                  className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center font-bold text-gray-700 hover:bg-gray-100 cursor-pointer text-lg"
                >
                  +
                </button>

                <span className="text-xs text-gray-500 ml-2 font-medium">
                  unités en stock ({product.stock} disponibles)
                </span>
              </div>

              {/* Notice Banner for Automatic Upgrades */}
              {autoUpgraded && !isWholesale && (
                <div className="mt-3 flex items-start gap-2 text-[11px] text-[#b45309] bg-amber-500/15 p-2 px-3 rounded-lg border border-amber-500/10">
                  <Sparkles className="w-3.5 h-3.5 mt-0.5 text-amber-600 flex-shrink-0" />
                  <span>
                    <strong>Seuil atteint !</strong> Nous avons automatiquement mis à niveau votre commande vers le <strong>Tarif Gros</strong> (-{Math.round(((product.retailPrice - product.wholesalePrice) / product.retailPrice) * 100)}% de réduction par pièce).
                  </span>
                </div>
              )}

              {/* Pre-order banner details */}
              {product.description.toLowerCase().includes('sur commande') && (
                <div className="mt-3 flex items-start gap-2 text-[11px] text-indigo-700 bg-indigo-50 p-2.5 px-3 rounded-lg border border-indigo-100 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 mt-0.5 text-indigo-600 flex-shrink-0" />
                  <span>
                    <strong>Produit sur commande :</strong> La préparation et le façonnage de cette création artisanale nécessitent un délai d'une semaine avant livraison.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Pricing Summary Block & Add To Cart button */}
          <div className="pt-6 border-t border-gray-100">
            {/* Live math preview */}
            <div className="space-y-1.5 mb-6">
              <div className="flex justify-between text-xs text-gray-500">
                <span>Calcul :</span>
                <span>{quantity} x {formatFCFA(currentUnitPrice)}</span>
              </div>
              
              {savings > 0 && (
                <div className="flex justify-between text-xs text-emerald-600 font-medium">
                  <span className="flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Économie Réalisée :
                  </span>
                  <span>- {formatFCFA(savings)} ({Math.round((savings / regularTotalPrice) * 100)}% d'économie)</span>
                </div>
              )}

              <div className="flex justify-between items-baseline pt-1">
                <span className="text-sm font-bold text-gray-900">Montant Total :</span>
                <span className="font-heading text-xl font-extrabold text-[#1a1a10]">
                  {formatFCFA(totalPrice)}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-grow bg-orange-600 hover:bg-orange-700 text-white font-heading font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition shadow-lg shadow-orange-600/20"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                Ajouter au panier ({quantity} {activeWholesaleState ? 'en Gros' : 'en Détail'})
              </button>

              <button
                onClick={shareProduct}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-3.5 rounded-2xl border border-gray-200 transition relative flex-shrink-0 cursor-pointer"
                title="Partager ce produit"
              >
                <Share2 className="w-5 h-5" />
                {shareFeedback && (
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">
                    Lien copié !
                  </span>
                )}
              </button>
            </div>

            <a
              href={`https://wa.me/22896955923?text=${encodeURIComponent(
                `Bonjour Jd’Ashop Togo, je m'intéresse au produit "${product.name}".\n` +
                `Est-il disponible en stock ? Merci d'avance !`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-heading font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition text-xs shadow-md shadow-emerald-500/10 hover:scale-[1.01]"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.324 5.328 0 11.81 0c3.142.001 6.098 1.222 8.322 3.448 2.224 2.226 3.442 5.185 3.442 8.329c-.002 6.488-5.327 11.813-11.81 11.813-2.003-.001-3.973-.515-5.717-1.498L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.7 1.451 5.305 0 9.619-4.314 9.621-9.617a9.55 9.55 0 0 0-2.788-6.791A9.55 9.55 0 0 0 11.81 1.582c-5.305 0-9.62 4.314-9.622 9.618-.001 1.902.486 3.447 1.448 4.948L2.45 21.5l5.447-1.428z" />
              </svg>
              Poser une question sur WhatsApp concernant ce produit
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
