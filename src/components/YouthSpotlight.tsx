import { useState, FormEvent } from 'react';
import { Target, Users, Landmark, Plus, ArrowRight, CheckCircle2, Award, Briefcase, HeartHandshake } from 'lucide-react';
import { Product } from '../types';
import akouviProfileImg from '../assets/images/akouvi_profile_1779362933408.png';

interface YouthSpotlightProps {
  onAddCustomProduct: (newProduct: Product) => void;
}

export default function YouthSpotlight({ onAddCustomProduct }: YouthSpotlightProps) {
  // Form states and success flag
  const [name, setName] = useState('Akouvi Fayosseh');
  const [businessName, setBusinessName] = useState('Jd’Ashop Togo');
  const [bio, setBio] = useState('Coopérative de jeunes diplômés dynamiques investis pour le rayonnement artisanal, numérique et agricole du Togo.');
  const [location, setLocation] = useState('Lomé, Togo');
  const [category, setCategory] = useState<'mode' | 'alimentation' | 'artisanat' | 'technologie'>('mode');
  
  const [productName, setProductName] = useState('');
  const [productDesc, setProductDesc] = useState('');
  const [retailPrice, setRetailPrice] = useState('');
  const [wholesalePrice, setWholesalePrice] = useState('');
  const [minQty, setMinQty] = useState('15');

  const [formSuccess, setFormSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !businessName || !productName || !retailPrice || !wholesalePrice) {
      alert('Veuillez remplir les informations indispensables.');
      return;
    }

    // Pick a default beautiful product image based on category
    let placeholderImage = 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80'; // crafts
    if (category === 'mode') {
      placeholderImage = 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=600&q=80';
    } else if (category === 'alimentation') {
      placeholderImage = 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80';
    } else if (category === 'technologie') {
      placeholderImage = 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80';
    }

    const createdProduct: Product = {
      id: 'custom-' + Date.now(),
      name: productName,
      category,
      image: placeholderImage,
      description: productDesc || 'Produit artisanal de haute qualité conçu localement par notre nouvelle coopérative membre.',
      retailPrice: parseInt(retailPrice),
      wholesalePrice: parseInt(wholesalePrice),
      wholesaleMinQty: parseInt(minQty) || 15,
      stock: 500,
      rating: 5.0,
      creator: {
        name,
        bio: bio || 'Nouvelle coopérative dynamique engagée pour l\'entrepreneuriat des jeunes.',
        image: akouviProfileImg,
        location: location || 'Abidjan, Côte d\'Ivoire',
        businessName,
        category: category.toUpperCase()
      }
    };

    onAddCustomProduct(createdProduct);
    setFormSuccess(true);
    
    // Clear form inputs
    setName('');
    setBusinessName('');
    setBio('');
    setLocation('');
    setProductName('');
    setProductDesc('');
    setRetailPrice('');
    setWholesalePrice('');
    setMinQty('15');

    setTimeout(() => {
      setFormSuccess(false);
    }, 5000);
  };

  return (
    <div id="youth-spotlight-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-in fade-in duration-300">
      
      {/* Editorial Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-teal-900 via-amber-950 to-orange-950 text-white p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
        <div className="absolute inset-0 opacity-15 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80')" }}></div>
        <div className="relative max-w-xl z-10 space-y-4">
          <span className="text-[10px] bg-amber-500 text-[#1a1a10] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            La Révolution Entrepreneuriale
          </span>
          <h1 className="font-heading text-3xl md:text-5xl font-black leading-tight">
            Propulser les Talents de la Jeunesse d'Afrique
          </h1>
          <p className="text-xs md:text-sm text-gray-200 leading-relaxed">
            Jd’Ashop est plus qu'un e-commerce : c'est l'accélérateur d'innovation pour les jeunes entrepreneurs africains. En levant les barrières de la distribution de gros et de détail, nous bâtissons la souveraineté économique d'Afrique de demain.
          </p>
          <div className="flex gap-4 pt-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-500" />
              <span className="text-xs font-semibold text-gray-100">100% circuits courts</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-amber-500" />
              <span className="text-xs font-semibold text-gray-100">Soutien direct aux petites coopératives</span>
            </div>
          </div>
        </div>

        {/* Dynamic Graphic Banner Box */}
        <div className="relative z-10 bg-[#fcfbf9]/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 w-full md:w-80 space-y-4 flex-shrink-0">
          <h3 className="font-heading text-sm font-bold text-amber-500 flex items-center gap-2">
            <Award className="w-4 h-4" /> Programme Jd'A Hub 2026
          </h3>
          <p className="text-[11px] text-gray-300">
            Nous offrons aux porteurs de projets une passerelle logistique pour expédier leurs lots partout en Afrique ainsi qu'en Europe.
          </p>
          <div className="flex justify-between text-xs pt-2 border-t border-white/5 font-mono">
            <div>
              <span className="block text-gray-400 text-[9px] uppercase">Bénévolats</span>
              <span className="font-bold text-white">412 coopératives</span>
            </div>
            <div>
              <span className="block text-gray-400 text-[9px] uppercase">Chiffre d’affaires</span>
              <span className="font-bold text-amber-400">+125M FCFA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Core Values - Bento Box Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-lg font-bold text-gray-900">Distribution Hybride</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Permettre aux artisans d'écouler de petits échantillons auprès de particuliers (En Détail) ou de signer des partenariats massifs auprès de distributeurs étrangers (En Gros) sur une seule et même interface.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-[#d97706]">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-lg font-bold text-gray-900">Modèle Coopératif Sûr</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Chaque achat soutient directement un projet identifié. Nous assurons le partage équitable de la marge commerciale: 85% de la valeur finale est directement réinjectée dans le pôle de production des entrepreneurs.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-600">
            <Landmark className="w-6 h-6" />
          </div>
          <h3 className="font-heading text-lg font-bold text-gray-900">Facilitateur de Paiement</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            En unifiant Orange Money, Wave Mobile Money et MTN MoMo aux côtés des cartes classiques, Jd'Ashop fluidifie l'accessibilité financière au cœur des usages locaux et africains les plus repandus.
          </p>
        </div>
      </div>

      {/* Interactive Join / Reference Product form */}
      <div id="vendor-portal-card" className="bg-gradient-to-b from-white to-[#fcfbf9] rounded-3xl border border-gray-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        
        {/* Portal Promo Left panel */}
        <div className="lg:col-span-4 bg-orange-950 p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden min-h-[400px]">
          <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80')" }}></div>
          
          <div className="relative z-10 space-y-4">
            <span className="text-[9px] bg-orange-600 text-white font-bold px-2 py-0.5 rounded-md uppercase tracking-widest">
              Rejoindre Jd'Ashop
            </span>
            <h3 className="font-heading text-2xl font-bold leading-tight">
              Référencez votre coopérative en quelques minutes
            </h3>
            <p className="text-xs text-orange-200/90 leading-relaxed">
              Vous êtes une jeune femme, un jeune homme entrepreneur, artisan ou transformateur agricole en Afrique sub-saharienne ? Soumettez votre produit ! Une fois validé, il figurera sur la boutique générale et sera achetable en gros ou détail.
            </p>
          </div>

          <div className="relative z-10 pt-8 border-t border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-xs text-orange-250">
              <Briefcase className="w-4 h-4 text-orange-400" />
              <span>Visibilité mondiale pour votre marque</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-orange-200">
              <HeartHandshake className="w-4 h-4 text-orange-400" />
              <span>Soutien logistique et douanier</span>
            </div>
          </div>
        </div>

        {/* Registration submission form Right Panel */}
        <div className="lg:col-span-8 p-8 md:p-12">
          <h3 className="font-heading text-xl font-bold text-[#1a1a10] mb-6 flex items-center gap-2">
            Formulaire de Soumission d'Innovation
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Nom complet du porteur de projet *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seydou Koné"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Nom de votre entreprise / coopérative *</label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Koko-Tech Sarl"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-orange-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Ville & Pays de production *</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Bouaké, Côte d'Ivoire"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Catégorie d'activité *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-orange-500"
                >
                  <option value="mode">👗 Mode, Textiles & Robes Wax</option>
                  <option value="alimentation">🍯 Agroalimentaire & Cosmétique Bio</option>
                  <option value="artisanat">🏺 Vannerie & Décoration d'Artisanat</option>
                  <option value="technologie">⚙️ High-Tech & Solutions Éco-bois</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase">Présentez brièvement votre histoire & impact coopératif *</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={2}
                placeholder="Jeunes femmes diplômées de Bouaké réunies pour valoriser la fibre de coco..."
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-orange-500"
              />
            </div>

            {/* Product description segments */}
            <div className="border-t border-dashed border-gray-200 pt-6 space-y-4">
              <h4 className="text-xs font-bold text-[#1a1a10] uppercase tracking-wider">
                📦 Information premier produit à référencer
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Nom commercial du produit *</label>
                  <input
                    type="text"
                    required
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="Chapeaux d'été tressés en liège"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-orange-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Seuil minimum de commande en gros *</label>
                  <input
                    type="number"
                    required
                    value={minQty}
                    onChange={(e) => setMinQty(e.target.value)}
                    placeholder="15"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-orange-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Prix unitaire au Détail *</label>
                  <input
                    type="number"
                    required
                    value={retailPrice}
                    onChange={(e) => setRetailPrice(e.target.value)}
                    placeholder="12000"
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-orange-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Prix unitaire de Gros (-25% ou plus conseillé) *</label>
                  <input
                    type="number"
                    required
                    value={wholesalePrice}
                    onChange={(e) => setWholesalePrice(e.target.value)}
                    placeholder="8000"
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-orange-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <span className="block text-[10px] font-bold text-gray-400 uppercase">Image produit illustrée</span>
                  <div className="bg-gray-100 border border-dashed border-gray-300 rounded-xl p-2 px-3 text-center text-[9px] text-gray-500 cursor-help" title="Unsplash est configuré automatiquement">
                    Illustration auto-affectée
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Description du produit et caractéristiques *</label>
                <textarea
                  value={productDesc}
                  onChange={(e) => setProductDesc(e.target.value)}
                  rows={2}
                  placeholder="Conception artisanale légère..."
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-orange-500"
                />
              </div>
            </div>

            {formSuccess ? (
              <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-2xl p-4 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>
                  <strong>Félicitations Seydou !</strong> Votre produit a été approuvé par la Jeunesse d'Afrique et est désomais disponible sur la Boutique de Jd'Ashop !
                </span>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-heading font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition shadow"
              >
                Soumettre mon produit à Jd’Ashop
                <Plus className="w-4 h-4" />
              </button>
            )}

            <p className="text-center text-[9px] text-gray-400 italic">
              * Soumission gratuite. En s'enregistrant, vous adhérez à la charte de commerce équitable Jeunesse d'Afrique.
            </p>
          </form>
        </div>

      </div>

    </div>
  );
}
