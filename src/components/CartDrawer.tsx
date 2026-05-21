import { useState } from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, Sparkles, Tag, Percent, Info, Truck } from 'lucide-react';
import { CartItem } from '../types';
import { formatFCFA } from './ProductCard';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (productId: 'prod-1' | 'prod-2' | 'prod-3' | 'prod-4' | 'prod-5' | 'prod-6' | string, newQty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: (shippingCost: number, discountAmount: number, promoCodeUsed: string) => void;
  selectedCountryName: string;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  selectedCountryName
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  // Shipping zone select
  const [shippingZone, setShippingZone] = useState<'local' | 'national' | 'regional' | 'international'>('local');

  if (!isOpen) return null;

  // Calculate costs
  const subtotal = cart.reduce((acc, item) => {
    // Determine which price applies
    const minQtyThreshold = item.product.wholesaleMinQty;
    const isWholesalePricing = item.quantity >= minQtyThreshold || item.isWholesale;
    const pricePerUnit = isWholesalePricing ? item.product.wholesalePrice : item.product.retailPrice;
    return acc + (pricePerUnit * item.quantity);
  }, 0);

  // Set shipping pricing based on selected zone
  const getShippingCost = () => {
    if (cart.length === 0) return 0;
    switch (shippingZone) {
      case 'local': return 2500; // Deliver within city limit (Abidjan, Dakar, etc.)
      case 'national': return 5000; // Inter-city delivery
      case 'regional': return 15000; // Regional ECOWAS/CEMAC shipping
      case 'international': return 35000; // Bulk air cargo export
      default: return 2500;
    }
  };

  const getShippingLabel = () => {
    switch (shippingZone) {
      case 'local': return 'Livraison urbaine express';
      case 'national': return 'Livraison nationale Cargo/Car';
      case 'regional': return 'Fret régional Afrique de l\'Ouest/Centrale';
      case 'international': return 'Fret Aérien Exports Internationaux';
      default: return '';
    }
  };

  const currentShippingCost = getShippingCost();
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const finalTotal = subtotal + currentShippingCost - discountAmount;

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const formatted = promoCode.trim().toUpperCase();
    if (formatted === 'JEUNESSE2026' || formatted === 'JDASHOP') {
      setDiscountPercent(15);
      setPromoSuccess('Code Promo appliqué ! -15% de réduction exclusive.');
    } else if (formatted === 'GROSVIP') {
      setDiscountPercent(10);
      setPromoSuccess('Code VIP appliqué ! -10% de réduction.');
    } else {
      setPromoError('Code promo invalide ou expiré.');
      setDiscountPercent(0);
    }
  };

  const handleQtyClick = (item: CartItem, change: number) => {
    const newQty = item.quantity + change;
    if (newQty < 1) {
      onRemoveItem(item.product.id);
    } else {
      onUpdateQty(item.product.id, newQty);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        id="cart-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
      ></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div id="cart-content" className="w-screen max-w-md bg-[#fcfbf9] flex flex-col h-full shadow-2xl border-l border-gray-100 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-orange-600" />
              <h2 className="font-heading text-lg font-bold text-[#1a1a10]">
                Votre Panier <span className="text-gray-400 font-sans font-normal">({cart.length})</span>
              </h2>
            </div>
            
            <button
              onClick={onClose}
              className="p-1 px-1.5 rounded-lg text-gray-400 hover:text-black hover:bg-gray-100 transition"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4 custom-scrollbar">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-80 text-center">
                <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-4 text-orange-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-base font-bold text-gray-800">Votre panier est vide</h3>
                <p className="text-xs text-gray-500 max-w-xs mt-1 leading-relaxed">
                  Découvrez nos produits d'exception conçus par la jeunesse africaine et profitez de tarifs en gros ou détails !
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 bg-[#1a1a10] hover:bg-orange-600 text-white font-medium text-xs px-5 py-2.5 rounded-xl transition cursor-pointer"
                >
                  Commencer mes achats
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => {
                  const thresholdMet = item.quantity >= item.product.wholesaleMinQty;
                  const displayWholesale = item.isWholesale || thresholdMet;
                  const appliedPrice = displayWholesale ? item.product.wholesalePrice : item.product.retailPrice;

                  return (
                    <div 
                      key={item.product.id}
                      className="bg-white p-4 rounded-2xl border border-gray-100 flex gap-3 shadow-xs relative group"
                    >
                      {/* Product Thumbnail */}
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover bg-gray-50 border border-gray-100 flex-shrink-0"
                      />

                      {/* Info */}
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="font-heading text-xs font-bold text-[#1a1a10] truncate group-hover:text-orange-600 transition">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-gray-300 hover:text-red-500 p-1 transition flex-shrink-0"
                            title="Retirer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Custom Wholesale vs Retail Badging Indicator */}
                        <div className="flex items-center gap-1.5 mt-1">
                          {displayWholesale ? (
                            <span className="bg-amber-100 text-[#b45309] text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider flex items-center gap-0.5">
                              <Percent className="w-2.5 h-2.5" /> Tarification Gros
                            </span>
                          ) : (
                            <span className="bg-gray-100 text-gray-500 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                              Détail
                            </span>
                          )}
                          <span className="text-[10px] text-gray-400">
                            {formatFCFA(appliedPrice)} / pc
                          </span>
                        </div>

                        {/* Adjuster */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg p-0.5 scale-90 -ml-1">
                            <button
                              onClick={() => handleQtyClick(item, -1)}
                              className="w-6 h-6 rounded bg-white font-bold flex items-center justify-center text-gray-600 hover:bg-gray-100 transition"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-gray-800">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleQtyClick(item, 1)}
                              className="w-6 h-6 rounded bg-white font-bold flex items-center justify-center text-gray-600 hover:bg-gray-100 transition"
                            >
                              +
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-[10px] text-gray-400 block">Total</span>
                            <span className="text-xs font-bold text-[#1a1a10]">
                              {formatFCFA(appliedPrice * item.quantity)}
                            </span>
                          </div>
                        </div>

                        {/* Pro discount recommendation */}
                        {!displayWholesale && (
                          <div className="mt-2 text-[8px] text-amber-700 bg-amber-500/5 p-1 px-2 rounded border border-amber-500/10 flex items-center gap-1">
                            <Info className="w-2.5 h-2.5 flex-shrink-0" />
                            <span>Ajoutez {item.product.wholesaleMinQty - item.quantity} de plus pour débloquer le prix de {formatFCFA(item.product.wholesalePrice)} (-{Math.round(((item.product.retailPrice - item.product.wholesalePrice)/item.product.retailPrice)*100)}%)</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                <button
                  onClick={onClearCart}
                  className="text-center w-full text-[10px] font-semibold text-gray-400 hover:text-red-500 uppercase tracking-widest pt-2 flex items-center justify-center gap-1 cursor-pointer transition"
                >
                  <Trash2 className="w-3 h-3" /> Vider le panier
                </button>
              </div>
            )}
          </div>

          {/* Pricing Summary Footer */}
          {cart.length > 0 && (
            <div className="border-t border-gray-100 bg-white p-6 space-y-4">
              
              {/* Shipping location select */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-orange-600" /> Options de livraison ({selectedCountryName})
                </label>
                <select
                  value={shippingZone}
                  onChange={(e) => setShippingZone(e.target.value as any)}
                  className="w-full text-xs font-medium border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-orange-500"
                >
                  <option value="local">Livraison locale express en ville - {formatFCFA(2500)}</option>
                  <option value="national">Envoi régional / national Intérieur - {formatFCFA(5000)}</option>
                  <option value="regional">Expédition CEDEAO / CEMAC Cargo - {formatFCFA(15000)}</option>
                  <option value="international">Export Fret International (Europe, Monde) - {formatFCFA(35000)}</option>
                </select>
                <div className="text-[9px] text-gray-400 italic">
                  * Géré par des transporteurs de confiance de l'écosystème Jeunesse d'Afrique.
                </div>
              </div>

              {/* Promo Code Segment */}
              <div className="pt-2">
                <div className="flex gap-2">
                  <div className="relative flex-grow">
                    <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Code Promo (ex: JDASHOP)"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 uppercase font-mono font-medium"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="bg-[#1a1a10] hover:bg-orange-600 text-white font-medium text-xs px-4 py-2 rounded-xl cursor-pointer transition flex-shrink-0"
                  >
                    Valider
                  </button>
                </div>
                {promoError && <p className="text-[10px] text-red-500 mt-1">{promoError}</p>}
                {promoSuccess && <p className="text-[10px] text-emerald-600 font-medium mt-1 flex items-center gap-1"><Sparkles className="w-2.5 h-2.5" /> {promoSuccess}</p>}
              </div>

              {/* Financial Breakdowns */}
              <div className="space-y-1.5 pt-2 border-t border-gray-100">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Sous-total articles :</span>
                  <span className="font-semibold text-gray-800">{formatFCFA(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-xs text-emerald-600">
                    <span>Réduction promo ({discountPercent}%) :</span>
                    <span className="font-semibold">- {formatFCFA(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Transport ({getShippingLabel()}) :</span>
                  <span className="font-semibold text-gray-800">{formatFCFA(currentShippingCost)}</span>
                </div>
                
                <div className="flex justify-between items-baseline pt-2 border-t border-dashed border-gray-100">
                  <span className="text-sm font-bold text-gray-900">Total à payer :</span>
                  <span className="font-heading text-lg font-extrabold text-[#1a1a10]">
                    {formatFCFA(finalTotal)}
                  </span>
                </div>
              </div>

              {/* Real payment check out redirection */}
              <button
                id="checkout-trigger-btn"
                onClick={() => onProceedToCheckout(currentShippingCost, discountAmount, promoCode)}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-heading font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition shadow-lg shadow-orange-600/20"
              >
                Paiement Sécurisé en Ligne
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Direct WhatsApp Contact option */}
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-gray-100"></div>
                <span className="flex-shrink mx-3 text-gray-400 text-[10px] uppercase font-bold tracking-widest bg-white px-2">OU</span>
                <div className="flex-grow border-t border-gray-100"></div>
              </div>

              <a
                href={`https://wa.me/22896955923?text=${encodeURIComponent(
                  `Bonjour Jd’Ashop Togo, je souhaite passer une commande directe :\n\n` +
                  cart.map(it => {
                    const hasWholesale = it.quantity >= it.product.wholesaleMinQty || it.isWholesale;
                    const appliedPrice = hasWholesale ? it.product.wholesalePrice : it.product.retailPrice;
                    return `- *${it.quantity}x ${it.product.name}* (${hasWholesale ? 'Gros' : 'Détail'}) : ${formatFCFA(appliedPrice * it.quantity)}`;
                  }).join('\n') + `\n\n` +
                  `*Sous-total* : ${formatFCFA(subtotal)}\n` +
                  (discountAmount > 0 ? `*Code Promo* : -${formatFCFA(discountAmount)}\n` : '') +
                  `*Livraison* : ${formatFCFA(currentShippingCost)} (${getShippingLabel()})\n` +
                  `*Total Estimé* : *${formatFCFA(finalTotal)}*\n\n` +
                  `Pouvez-vous valider ma commande s'il vous plaît ?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-heading font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition shadow-lg shadow-emerald-500/10 hover:scale-[1.01]"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.324 5.328 0 11.81 0c3.142.001 6.098 1.222 8.322 3.448 2.224 2.226 3.442 5.185 3.442 8.329c-.002 6.488-5.327 11.813-11.81 11.813-2.003-.001-3.973-.515-5.717-1.498L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.7 1.451 5.305 0 9.619-4.314 9.621-9.617a9.55 9.55 0 0 0-2.788-6.791A9.55 9.55 0 0 0 11.81 1.582c-5.305 0-9.62 4.314-9.622 9.618-.001 1.902.486 3.447 1.448 4.948L2.45 21.5l5.447-1.428z" />
                </svg>
                Commander directement via WhatsApp
              </a>

              <div className="text-center text-[9px] text-gray-400">
                🔒 Transaction 100% sécurisée via Crypto/Cartes & Mobile Money.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
