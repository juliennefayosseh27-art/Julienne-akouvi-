import { useState } from 'react';
import { ShoppingBag, Menu, X, Globe, Briefcase, History, Sparkles } from 'lucide-react';
import { AFRICAN_COUNTRIES } from '../data';
import AppLogo from './AppLogo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onCartClick: () => void;
  selectedCountry: typeof AFRICAN_COUNTRIES[0];
  onCountryChange: (country: typeof AFRICAN_COUNTRIES[0]) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  cartCount,
  onCartClick,
  selectedCountry,
  onCountryChange
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);

  return (
    <header id="app-header" className="sticky top-0 z-40 w-full bg-[#fcfbf9]/95 backdrop-blur-md border-b border-[#1a1a10]/5 transition-all">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <button 
              id="brand-logo" 
              onClick={() => setActiveTab('shop')} 
              className="flex items-center text-left focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-xl p-1 hover:bg-amber-500/5 transition"
            >
              <AppLogo size="sm" textColor="text-[#1a1a10]" />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              id="nav-shop"
              onClick={() => setActiveTab('shop')}
              className={`font-heading font-medium text-sm transition-all pb-1 border-b-2 ${
                activeTab === 'shop'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-600 hover:text-black hover:border-gray-300'
              }`}
            >
              Boutique (Gros & Détail)
            </button>
            <button
              id="nav-spotlight"
              onClick={() => setActiveTab('spotlight')}
              className={`font-heading font-medium text-sm transition-all pb-1 border-b-2 flex items-center gap-1.5 ${
                activeTab === 'spotlight'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-600 hover:text-black hover:border-gray-300'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Espace Jeune Entrepreneur
            </button>
            <button
              id="nav-orders"
              onClick={() => setActiveTab('orders')}
              className={`font-heading font-medium text-sm transition-all pb-1 border-b-2 flex items-center gap-1.5 ${
                activeTab === 'orders'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-600 hover:text-black hover:border-gray-300'
              }`}
            >
              <History className="w-3.5 h-3.5 text-orange-500" />
              Suivi Commandes
            </button>
          </nav>

          {/* User Controls & Cart */}
          <div className="flex items-center gap-4">
            {/* Country Selector */}
            <div className="relative">
              <button
                id="country-selector-btn"
                onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                className="flex items-center gap-1.5 bg-amber-500/5 hover:bg-amber-500/10 text-[#1a1a10] border border-amber-500/10 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition"
              >
                <Globe className="w-3.5 h-3.5 text-amber-700" />
                <span>{selectedCountry.flag} {selectedCountry.name}</span>
              </button>

              {countryDropdownOpen && (
                <div id="country-dropdown" className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50 max-h-80 overflow-y-auto custom-scrollbar">
                  <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                    Destinations et Devises
                  </div>
                  {AFRICAN_COUNTRIES.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => {
                        onCountryChange(country);
                        setCountryDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs flex items-center justify-between hover:bg-amber-500/5 transition ${
                        selectedCountry.code === country.code ? 'font-semibold text-orange-600 bg-orange-50/50' : 'text-gray-700'
                      }`}
                    >
                      <span>{country.flag} {country.name}</span>
                      <span className="text-[10px] font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                        {country.currency}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Shopping Cart Button */}
            <button
              id="cart-trigger-btn"
              onClick={onCartClick}
              className="relative p-2.5 rounded-xl bg-[#1a1a10] hover:bg-orange-600 text-white transition duration-300 cursor-pointer shadow-md shadow-[#1a1a10]/10"
              aria-label="Panier"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white ring-2 ring-[#fcfbf9]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:text-black focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-[#fcfbf9] border-b border-[#1a1a10]/5 px-4 pt-2 pb-6 space-y-3 shadow-inner">
          <button
            id="mobile-nav-shop"
            onClick={() => {
              setActiveTab('shop');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg font-heading font-medium text-sm flex items-center gap-2 ${
              activeTab === 'shop' ? 'bg-orange-50 text-orange-600' : 'text-gray-700'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Boutique (Gros & Détail)
          </button>
          <button
            id="mobile-nav-spotlight"
            onClick={() => {
              setActiveTab('spotlight');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg font-heading font-medium text-sm flex items-center gap-2 ${
              activeTab === 'spotlight' ? 'bg-orange-50 text-orange-600' : 'text-gray-700'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            Espace Jeune Entrepreneur
          </button>
          <button
            id="mobile-nav-orders"
            onClick={() => {
              setActiveTab('orders');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-lg font-heading font-medium text-sm flex items-center gap-2 ${
              activeTab === 'orders' ? 'bg-orange-50 text-orange-600' : 'text-gray-700'
            }`}
          >
            <History className="w-4 h-4 text-orange-500" />
            Suivi Commandes
          </button>

          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <span className="text-xs text-gray-500 italic px-4">
              Jeunesse d’Afrique : Propulsons nos innovations locales en gros et en détail.
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
