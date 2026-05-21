import { useState, useEffect } from 'react';
import { Search, Percent, Filter, HelpCircle, Heart, Star, Sparkles, Building2, ShoppingBag } from 'lucide-react';

// Data imports
import { INITIAL_PRODUCTS, AFRICAN_COUNTRIES } from './data';
import { Product, CartItem, Order } from './types';

// Components
import Header from './components/Header';
import ProductCard, { formatFCFA } from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import YouthSpotlight from './components/YouthSpotlight';
import Dashboard from './components/Dashboard';
import AppLogo from './components/AppLogo';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('shop');

  // Country Selection
  const [selectedCountry, setSelectedCountry] = useState(() => AFRICAN_COUNTRIES.find(c => c.code === 'TG') || AFRICAN_COUNTRIES[0]);

  // Catalog State (Products) - dynamic to allow custom products added via the Spotlight form
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('jdashop_custom_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Product[];
        return [...INITIAL_PRODUCTS, ...parsed];
      } catch (e) {
        return INITIAL_PRODUCTS;
      }
    }
    return INITIAL_PRODUCTS;
  });

  // Shopping Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('jdashop_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Customer Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('jdashop_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // UI Interactive States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [wholesaleFilter, setWholesaleFilter] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'rating-desc'>('default');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutParameters, setCheckoutParameters] = useState({
    shippingCost: 0,
    discountAmount: 0,
    promoCodeUsed: ''
  });

  // Back up local state on mutate
  useEffect(() => {
    localStorage.setItem('jdashop_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('jdashop_orders', JSON.stringify(orders));
  }, [orders]);

  // Handle adding custom items from Youth Spotlight
  const handleAddNewCustomProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    // Save to local storage custom items separate from initial constants
    const currentCustom = localStorage.getItem('jdashop_custom_products');
    let customArr: Product[] = [];
    if (currentCustom) {
      try {
        customArr = JSON.parse(currentCustom);
      } catch (e) {}
    }
    customArr.push(newProduct);
    localStorage.setItem('jdashop_custom_products', JSON.stringify(customArr));
  };

  // Add item to cart
  const handleAddToCart = (product: Product, qty: number, isWholesale: boolean) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        const currentQty = updated[existingIdx].quantity + qty;
        const autoWholesale = currentQty >= product.wholesaleMinQty;
        updated[existingIdx] = {
          product,
          quantity: currentQty,
          isWholesale: isWholesale || autoWholesale
        };
        return updated;
      } else {
        return [...prev, { product, quantity: qty, isWholesale }];
      }
    });
    // Visual opening feedback
    setCartOpen(true);
  };

  // Update item quantities in Cart with high fidelity automatic pricing switching
  const handleUpdateCartQty = (productId: string, newQty: number) => {
    setCart((prev) => {
      return prev.map((item) => {
        if (item.product.id === productId) {
          const meetsWholesaleThreshold = newQty >= item.product.wholesaleMinQty;
          return {
            ...item,
            quantity: newQty,
            isWholesale: meetsWholesaleThreshold // automatic upgrade/downgrade Pricing tier
          };
        }
        return item;
      });
    });
  };

  // Remove item from cart
  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Clear single user cart session
  const handleClearCart = () => {
    setCart([]);
  };

  // Initiate modal checkout process
  const handleProceedToCheckout = (shippingCost: number, discountAmount: number, promoCodeUsed: string) => {
    setCheckoutParameters({ shippingCost, discountAmount, promoCodeUsed });
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  // Complete Simulated Checkout & Redirect to tracking
  const handleOrderCompleted = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]); // Reset Cart
    setCheckoutOpen(false);
    setActiveTab('orders'); // Jump directly to Tracking dashboard!
  };

  // Total cart item helper count
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filter Catalog
  const filteredProducts = products.filter((prod) => {
    const term = searchQuery.toLowerCase();
    const matchesSearch = 
      prod.name.toLowerCase().includes(term) ||
      prod.description.toLowerCase().includes(term) ||
      prod.creator.name.toLowerCase().includes(term) ||
      prod.creator.businessName.toLowerCase().includes(term);

    const matchesCategory = selectedCategory === 'all' || prod.category === selectedCategory;
    const matchesWholesale = !wholesaleFilter || prod.wholesalePrice < prod.retailPrice;

    return matchesSearch && matchesCategory && matchesWholesale;
  });

  // Sort Catalog
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'rating-desc') {
      return b.rating - a.rating;
    }
    return 0; // maintain original listing
  });

  // Featured products
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-[#1a1a10] flex flex-col justify-between">
      
      {/* Dynamic Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItemsCount}
        onCartClick={() => setCartOpen(true)}
        selectedCountry={selectedCountry}
        onCountryChange={setSelectedCountry}
      />

      <main className="flex-grow">
        {/* ================= SECTOR 1 : BOUTIQUE / SHOP ================= */}
        {activeTab === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
            
            {/* Elegant Shop Hero Welcome Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-[#1a1a10] text-[#fcfbf9] p-8 md:p-12 shadow-2xl">
              <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80')" }}></div>
              <div className="relative max-w-2xl z-10 space-y-3">
                <div className="inline-flex items-center gap-1.5 bg-orange-600 font-heading text-[10px] font-black uppercase text-white px-2.5 py-1 rounded-md">
                  <Sparkles className="w-3 h-3" /> Jeunesse d'Afrique active l'économie
                </div>
                <h1 className="font-heading text-2xl md:text-4xl font-black leading-tight">
                  Jd’Ashop : Le Carrefour de Vente en Gros & Détail
                </h1>
                <p className="text-xs text-gray-300 md:max-w-xl">
                  Achetez auprès de coopératives de jeunes diplômés d'Afrique subsaharienne. Combinez commandes personnelles ou constitution de stock pour votre commerce à prix réduit.
                </p>
                
                {/* Visual statistics ribbon */}
                <div className="flex gap-6 pt-4 text-[11px] border-t border-white/10 font-mono">
                  <div>
                    <span className="block text-gray-400 text-[8px] uppercase">Paiement Garanti</span>
                    <span className="font-bold">Mobile Money & Cartes</span>
                  </div>
                  <div>
                    <span className="block text-gray-400 text-[8px] uppercase">Seuil de Gros</span>
                    <span className="font-bold text-amber-500">Dès 10 à 50 pièces</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Showcase Horizontal Ribbon */}
            {featuredProducts.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-heading text-lg font-bold text-[#1a1a10] flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> Les Innovations Vedettes du Mois
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {featuredProducts.map(p => (
                    <div 
                      key={p.id}
                      className="bg-gradient-to-br from-amber-500/5 to-orange-500/5 rounded-3xl border border-amber-500/10 p-5 flex items-start gap-4 hover:shadow-lg transition"
                    >
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-2xl object-cover bg-gray-100 flex-shrink-0"
                      />
                      <div className="min-w-0 flex-grow">
                        <span className="text-[8px] font-bold text-orange-600 bg-orange-50 px-1 py-0.5 rounded uppercase">gros & détail</span>
                        <h3 className="font-heading text-xs font-bold text-gray-900 truncate mt-1">
                          {p.name}
                        </h3>
                        <p className="text-[10px] text-gray-500 line-clamp-2 mt-0.5">
                          Conçu par {p.creator.businessName} ({p.creator.location.split(',')[0]})
                        </p>
                        <div className="flex justify-between items-center mt-3 pt-2 border-t border-amber-500/10">
                          <span className="text-[10px] font-heading font-extrabold text-[#1a1a10]">
                            Détail: {formatFCFA(p.retailPrice)}
                          </span>
                          <span className="text-[9px] font-heading font-bold bg-amber-500/10 text-amber-800 px-1.5 py-0.5 rounded">
                            Gros: {formatFCFA(p.wholesalePrice)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Search, Filter categories and Wholesale toggle */}
            <div id="filter-wrapper" className="bg-white rounded-3xl border border-gray-150 p-6 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
                
                {/* Search query box */}
                <div className="relative flex-grow max-w-md">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un vêtement Wax, beurre de karité, créateur..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500"
                  />
                </div>

                {/* Filters selection */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 custom-scrollbar">
                  {[
                    { id: 'all', label: 'Tout Jd\'Ashop' },
                    { id: 'mode', label: '👗 Mode Wax' },
                    { id: 'alimentation', label: '🍯 Alimentation & Beauté' },
                    { id: 'artisanat', label: '🏺 Artisanat' },
                    { id: 'technologie', label: '⚙️ High-Tech Bois' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition flex-shrink-0 ${
                        selectedCategory === cat.id
                          ? 'bg-[#1a1a10] text-[#fcfbf9] font-bold'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Wholesale-only & Rating Sort Option */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-3 border-t border-gray-50">
                <div className="flex items-center">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wholesaleFilter}
                      onChange={(e) => setWholesaleFilter(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-orange-600"></div>
                    <span className="ml-2 text-xs font-semibold text-gray-700 flex items-center gap-1 select-none">
                      <Percent className="w-3.5 h-3.5 text-orange-600" />
                      Afficher uniquement les produits avec marge grossiste élevée
                    </span>
                  </label>
                </div>

                {/* Rating sorting selector */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-semibold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Tri par note :
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'default' | 'rating-desc')}
                    className="bg-gray-50 border border-gray-200 text-xs font-bold text-gray-700 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  >
                    <option value="default">Par défaut</option>
                    <option value="rating-desc">Meilleures notes (★ 5 à 1)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Listing Grid */}
            <div id="product-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedProducts.length > 0 ? (
                sortedProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onViewDetails={setSelectedProduct}
                  />
                ))
              ) : (
                <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center py-20 bg-white border border-gray-100 rounded-3xl">
                  <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <h3 className="text-base font-bold text-gray-800">Aucun produit ne correspond</h3>
                  <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto leading-relaxed">
                    Essayez de modifier vos filtres ou lancez une autre recherche pour trouver les innovations en gros ou détail.
                  </p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* ================= SECTOR 2 : SPOTLIGHT / CREATOR PORTAL ================= */}
        {activeTab === 'spotlight' && (
          <YouthSpotlight onAddCustomProduct={handleAddNewCustomProduct} />
        )}

        {/* ================= SECTOR 3 : USER ORDER DASHBOARD TRACER ================= */}
        {activeTab === 'orders' && (
          <Dashboard orders={orders} />
        )}
      </main>

      {/* ================= MODAL OVERLAYS & SLIDE-OUTS ================= */}

      {/* Product parameters configuring Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart side Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
        selectedCountryName={selectedCountry.name}
      />

      {/* Mobile money & Card transaction simulation Modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        shippingCost={checkoutParameters.shippingCost}
        discountAmount={checkoutParameters.discountAmount}
        promoCodeUsed={checkoutParameters.promoCodeUsed}
        selectedCountry={selectedCountry}
        onOrderCompleted={handleOrderCompleted}
        onClearCart={handleClearCart}
      />

      {/* Elegant Editorial Footer */}
      <footer className="bg-[#1a1a10] text-[#fcfbf9]/60 text-xs py-12 mt-16 border-t border-orange-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/5">
            
            {/* Logo description */}
            <div className="space-y-3 col-span-1 md:col-span-2">
              <AppLogo size="md" textColor="text-white" theme="dark" />
              <p className="text-[11px] leading-relaxed text-gray-400">
                La plateforme officielle de l'association Jeunesse d’Afrique. Conçue pour promouvoir le commerce solidaire local, l'excellence des jeunes diplômés africains et de nos créations artisanales, agricoles et numériques en gros et en détail.
              </p>
            </div>

            {/* Quick links */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">
                Navigation
              </h4>
              <ul className="space-y-1.5 text-[11px] font-medium">
                <li>
                  <button onClick={() => setActiveTab('shop')} className="hover:text-white cursor-pointer transition">
                    Acheter en ligne (Boutique)
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('spotlight')} className="hover:text-white cursor-pointer transition">
                    Espace Créateur Spotlight
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab('orders')} className="hover:text-white cursor-pointer transition">
                    Suivi d'expédition Cargo
                  </button>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">
                Support & Contact
              </h4>
              <p className="text-[11px] leading-relaxed text-gray-400">
                📍 <strong>Adresse :</strong> Adidogomé la Pampas, Lomé, Togo
                <br />
                📞 <strong>Service Client :</strong>{' '}
                <a 
                  href="https://wa.me/22896955923" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-orange-400 hover:underline inline-flex items-center gap-1 font-semibold"
                >
                  +228 96955923 (WhatsApp)
                </a>
              </p>
              <p className="text-[10px] leading-relaxed text-gray-500 pt-1">
                Crypto/Cartes & Mobile Money (MTN Momo, Orange Money, Wave) supportés.
              </p>
            </div>

          </div>

          {/* Copy section */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-500">
            <span>
              &copy; {new Date().getFullYear()} Jd’Ashop - Jeunesse d'Afrique. Tous droits réservés.
            </span>
            <div className="flex gap-4">
              <span className="hover:text-[#fcfbf9] transition cursor-help" title="Contrat Commerce Équitable">
                Charte Éthique
              </span>
              <span>&middot;</span>
              <span className="hover:text-[#fcfbf9] transition cursor-help" title="Double tarification Gros & Détail">
                Conditions Générales de Vente
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Action Trigger */}
      <a
        href="https://wa.me/22896955923"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition duration-300 group border border-emerald-400/20"
        title="Contactez le Service Client sur WhatsApp"
      >
        <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.324 5.328 0 11.81 0c3.142.001 6.098 1.222 8.322 3.448 2.224 2.226 3.442 5.185 3.442 8.329c-.002 6.488-5.327 11.813-11.81 11.813-2.003-.001-3.973-.515-5.717-1.498L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.7 1.451 5.305 0 9.619-4.314 9.621-9.617a9.55 9.55 0 0 0-2.788-6.791A9.55 9.55 0 0 0 11.81 1.582c-5.305 0-9.62 4.314-9.622 9.618-.001 1.902.486 3.447 1.448 4.948L2.45 21.5l5.447-1.428z" />
        </svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2.5 transition-all duration-300 text-xs font-bold font-heading whitespace-nowrap">
          Service Client (+228 96955923)
        </span>
      </a>

    </div>
  );
}
