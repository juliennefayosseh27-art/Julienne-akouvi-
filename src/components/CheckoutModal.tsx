import { useState, FormEvent, useEffect } from 'react';
import { X, CreditCard, Phone, Smartphone, CheckCircle, ShieldCheck, Loader2, ArrowRight, MapPin, Sparkles, Receipt } from 'lucide-react';
import { PaymentMethod, CartItem, Order } from '../types';
import { formatFCFA } from './ProductCard';
import { AFRICAN_COUNTRIES } from '../data';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  shippingCost: number;
  discountAmount: number;
  promoCodeUsed: string;
  selectedCountry: typeof AFRICAN_COUNTRIES[0];
  onOrderCompleted: (order: Order) => void;
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  shippingCost,
  discountAmount,
  promoCodeUsed,
  selectedCountry,
  onOrderCompleted,
  onClearCart
}: CheckoutModalProps) {
  // Checkout stages: 'details' -> 'payment' -> 'submitting_payment' -> 'success'
  const [stage, setStage] = useState<'details' | 'payment' | 'submitting_payment' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('orange_money');

  // Customer credentials
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formCountry, setFormCountry] = useState(selectedCountry.name);

  // Sync / Prefill details dynamically on country toggle or modal open
  useEffect(() => {
    if (isOpen) {
      setFormCountry(selectedCountry.name);
      
      // Auto-set first available mobile money method from selected country
      if (selectedCountry.mobileMoney && selectedCountry.mobileMoney.length > 0) {
        setPaymentMethod(selectedCountry.mobileMoney[0] as PaymentMethod);
      } else {
        setPaymentMethod('wave');
      }

      // If Togo (TG), prefill coordinates requested by client +228 96955923
      if (selectedCountry.code === 'TG') {
        setFormPhone('+228 96955923');
        setFormEmail('akouvifayosseh8@gmail.com');
        setFormCity('Lomé');
        setFormName('Akouvi Fayosseh');
        setMomoNumber('+228 96955923');
      }
    }
  }, [isOpen, selectedCountry]);

  // Financial summary
  const subtotal = cart.reduce((acc, item) => {
    const minQty = item.product.wholesaleMinQty;
    const isWholesalePricing = item.quantity >= minQty || item.isWholesale;
    return acc + ((isWholesalePricing ? item.product.wholesalePrice : item.product.retailPrice) * item.quantity);
  }, 0);
  const totalAmount = subtotal + shippingCost - discountAmount;

  // Mobile Money dynamic step inputs
  const [momoNumber, setMomoNumber] = useState('');
  const [momoPin, setMomoPin] = useState('');
  const [momoStatusMessage, setMomoStatusMessage] = useState('');
  const [momoStep, setMomoStep] = useState<1 | 2 | 3>(1); // 1: input phone, 2: simulated phone push OTP pin, 3: completed

  // Card dynamics
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Generated order state
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const handleNextToPayment = (e: FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formPhone || !formAddress || !formCity) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    setMomoNumber(formPhone); // seed mobile money number with shipping phone
    setStage('payment');
  };

  const handleTriggerPayment = () => {
    if (paymentMethod !== 'card') {
      if (!momoNumber) {
        alert('Veuillez entrer le numéro de téléphone pour le Mobile Money.');
        return;
      }
      // Start simulated USSD push
      setStage('submitting_payment');
      setMomoStatusMessage('Génération de la clé de transaction API...');
      
      setTimeout(() => {
        setMomoStatusMessage('Notification de paiement envoyée sur votre téléphone...');
        setTimeout(() => {
          // transition to typing PIN on phone simulator screen
          setStage('payment');
          setMomoStep(2);
        }, 1500);
      }, 1500);
    } else {
      // Card flow submit
      if (!cardNumber || !cardHolder || !cardExpiry || !cardCvv) {
        alert('Veuillez renseigner toutes les informations de carte bancaire.');
        return;
      }
      setStage('submitting_payment');
      setMomoStatusMessage('Connexion sécurisée 3D-Secure 2.0...');
      
      setTimeout(() => {
        setMomoStatusMessage('Débit de la carte autorisé par votre banque...');
        setTimeout(() => {
          handleSuccessOrder();
        }, 2000);
      }, 1500);
    }
  };

  const handleMomoPinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!momoPin || momoPin.length < 4) {
      alert('Veuillez entrer votre code PIN à 4 chiffres.');
      return;
    }

    setStage('submitting_payment');
    setMomoStatusMessage(`Authentification du code secret avec ${paymentMethod.replace('_', ' ').toUpperCase()}...`);
    
    setTimeout(() => {
      setMomoStatusMessage('Paiement approuvé ! Impression de la facture numérique...');
      setTimeout(() => {
        handleSuccessOrder();
      }, 1500);
    }, 1500);
  };

  const handleSuccessOrder = () => {
    const rawOrder: Order = {
      id: 'CMD-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      items: cart.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.quantity >= item.product.wholesaleMinQty ? item.product.wholesalePrice : item.product.retailPrice,
        isWholesale: item.quantity >= item.product.wholesaleMinQty || item.isWholesale
      })),
      subtotal,
      shipping: shippingCost,
      total: totalAmount,
      paymentMethod,
      paymentDetails: {
        phoneNumber: paymentMethod !== 'card' ? momoNumber : undefined,
        cardNumber: paymentMethod === 'card' ? `✦✦✦✦ ✦✦✦✦ ✦✦✦✦ ${cardNumber.slice(-4)}` : undefined
      },
      status: 'pending',
      customerName: formName,
      customerEmail: formEmail,
      customerPhone: formPhone,
      customerAddress: formAddress,
      customerCity: formCity,
      customerCountry: formCountry
    };

    setCompletedOrder(rawOrder);
    onOrderCompleted(rawOrder);
    setStage('success');
  };

  const handleResetCheckout = () => {
    onClearCart();
    onClose();
    // Reset states
    setStage('details');
    setMomoStep(1);
    setMomoPin('');
    setFormName('');
    setFormEmail('');
    setFormAddress('');
    setFormCity('');
    setFormPhone('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={stage !== 'submitting_payment' && stage !== 'success' ? onClose : undefined}
        className="absolute inset-0 bg-[#1a1a10]/50 backdrop-blur-xs transition-opacity"
      ></div>

      {/* Main Container */}
      <div id="checkout-container" className="relative bg-[#fcfbf9] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 md:p-8 z-10 animate-in fade-in duration-200">
        
        {/* Close button */}
        {stage !== 'submitting_payment' && stage !== 'success' && (
          <button
            onClick={onClose}
            className="absolute right-4 top-4 bg-white hover:bg-red-50 text-gray-400 hover:text-red-500 p-1.5 rounded-full border border-gray-100 shadow-sm transition"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* ================= STAGE 1 : SHIPPING DETAILS ================= */}
        {stage === 'details' && (
          <div>
            <div className="mb-6">
              <span className="text-[10px] bg-orange-100 text-[#b45309] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Étape 1 sur 2
              </span>
              <h2 className="font-heading text-xl md:text-2xl font-bold text-[#1a1a10] mt-2">
                Informations de livraison
              </h2>
              <p className="text-xs text-gray-500">
                Où devons-nous expédier vos produits de la Jeunesse d'Afrique ? 
              </p>
            </div>

            <form onSubmit={handleNextToPayment} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-500 uppercase">Nom complet *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Jean Dupont Kouamé"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-500 uppercase">Adresse Email *</label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="jean.dupont@gmail.com"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-500 uppercase">Numéro de téléphone *</label>
                <input
                  type="tel"
                  required
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="+225 07 12 34 56 78"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-500 uppercase">Adresse de livraison exacte *</label>
                <input
                  type="text"
                  required
                  value={formAddress}
                  onChange={(e) => setFormAddress(e.target.value)}
                  placeholder="Quartier Cocody, Rue de l'Émergence, Villa 41"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-500 uppercase">Ville *</label>
                <input
                  type="text"
                  required
                  value={formCity}
                  onChange={(e) => setFormCity(e.target.value)}
                  placeholder="Abidjan"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-500 uppercase">Pays *</label>
                <select
                  value={formCountry}
                  onChange={(e) => setFormCountry(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                >
                  {AFRICAN_COUNTRIES.map(c => (
                    <option key={c.code} value={c.name}>{c.flag} {c.name}</option>
                  ))}
                  <option value="International">Autre Pays International</option>
                </select>
              </div>

              {/* Order quick summary box */}
              <div className="md:col-span-2 mt-4 bg-gray-50/80 rounded-2xl p-4 border border-gray-200/50">
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="text-xs font-bold text-[#1a1a10]">Résumé financier rapide</h4>
                  <span className="text-[11px] text-gray-500">
                    {cart.reduce((s, it) => s + it.quantity, 0)} articles
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Articles + Livraison locale/cargo :</span>
                  <span className="font-extrabold text-[#1a1a10]">{formatFCFA(totalAmount)}</span>
                </div>
              </div>

              <div className="md:col-span-2 pt-4 border-t border-gray-100 flex justify-end">
                <button
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-heading font-semibold py-3 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition shadow"
                >
                  Passer au choix du paiement
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================= STAGE 2 : PAYMENT SELECTION & GATEWAY ================= */}
        {stage === 'payment' && momoStep === 1 && (
          <div>
            <div className="mb-6 flex justify-between items-start">
              <div>
                <span className="text-[10px] bg-orange-100 text-[#b45309] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Étape 2 sur 2
                </span>
                <h2 className="font-heading text-xl md:text-2xl font-bold text-[#1a1a10] mt-2">
                  Frais de transaction : {formatFCFA(totalAmount)}
                </h2>
                <p className="text-xs text-gray-500">
                  Systèmes de paiement locaux sécurisés adaptés à l'Afrique sub-saharienne.
                </p>
              </div>
              <button
                onClick={() => setStage('details')}
                className="text-xs font-bold text-orange-600 hover:text-orange-700"
              >
                Retour aux coordonnées
              </button>
            </div>

            {/* Selector Grid of payment options */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { id: 'orange_money', label: 'Orange Money', color: 'border-orange-500 text-orange-500 bg-orange-50/20' },
                { id: 'mtn_momo', label: 'MTN MoMo', color: 'border-yellow-500 text-yellow-600 bg-yellow-50/20' },
                { id: 'wave', label: 'Wave Money', color: 'border-sky-500 text-sky-600 bg-sky-50/20' },
                { id: 'tmoney', label: 'T-Money', color: 'border-blue-500 text-blue-600 bg-blue-50/20' },
                { id: 'moov', label: 'Moov Money', color: 'border-emerald-500 text-emerald-600 bg-emerald-50/20' },
                { id: 'mobicash', label: 'Mobicash', color: 'border-[#15803d] text-[#15803d] bg-green-50/20' },
                { id: 'airtel_money', label: 'Airtel Money', color: 'border-[#b91c1c] text-[#b91c1c] bg-red-50/20' },
                { id: 'card', label: 'Carte Visa/Mastercard', color: 'border-purple-600 text-purple-700 bg-purple-50/10' }
              ].filter(opt => opt.id === 'card' || (selectedCountry.mobileMoney && selectedCountry.mobileMoney.includes(opt.id)))
               .map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setPaymentMethod(opt.id as PaymentMethod)}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition cursor-pointer text-center ${
                    paymentMethod === opt.id
                      ? opt.color + ' ring-2 ring-offset-2 ring-[#fcfbf9]'
                      : 'border-gray-200 bg-white hover:border-gray-300 text-gray-700'
                  }`}
                >
                  {opt.id !== 'card' ? (
                    <Smartphone className="w-6 h-6" />
                  ) : (
                    <CreditCard className="w-6 h-6" />
                  )}
                  <span className="text-[11px] font-bold">{opt.label}</span>
                </button>
              ))}
            </div>

            {/* Forms according to choice */}
            {paymentMethod !== 'card' ? (
              <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">
                    {paymentMethod === 'orange_money' && 'OM'}
                    {paymentMethod === 'mtn_momo' && 'MTN'}
                    {paymentMethod === 'wave' && 'W'}
                    {paymentMethod === 'tmoney' && 'TM'}
                    {paymentMethod === 'moov' && 'MV'}
                    {paymentMethod === 'mobicash' && 'MC'}
                    {paymentMethod === 'airtel_money' && 'AM'}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-gray-800">
                      Régler via {paymentMethod.replace('_', ' ').toUpperCase()}
                    </h3>
                    <p className="text-[10px] text-gray-500">
                      Vous recevrez une invite de confirmation USSD Push / OTP sur votre téléphone portable.
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Entrez votre numéro de téléphone de facturation *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={momoNumber}
                      onChange={(e) => setMomoNumber(e.target.value)}
                      placeholder={selectedCountry.code === 'TG' ? "+228 96 95 59 23" : "+225 07 89 45 12 30"}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>
              </div>
            ) : (
              // Credit Card Form Frame
              <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold text-[#1a1a10] flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-orange-600" /> Saisie sécurisée de la carte de crédit
                  </h3>
                  <span className="text-[10px] font-mono text-gray-400">SSL 256-Bit</span>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase">Numéro de carte *</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                    placeholder="4111 2222 3333 4444"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono font-semibold focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Titulaire *</label>
                    <input
                      type="text"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="Jean Dupont"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase">Expiration (MM/AA) *</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                      placeholder="12/28"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono font-semibold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-gray-400 uppercase">Code de sécurité (CVV) *</label>
                  <input
                    type="password"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                    placeholder="123"
                    className="w-32 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono font-semibold focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Prompt validation */}
            <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-100">
              <span className="text-[10px] text-gray-500 italic max-w-sm text-center sm:text-left">
                * En confirmant, vous autorisez les passerelles de developpement Jd'Ashop à simuler le prélèvement de la somme de {formatFCFA(totalAmount)}.
              </span>
              <button
                id="do-payment-btn"
                onClick={handleTriggerPayment}
                className="bg-orange-600 hover:bg-orange-700 text-white font-heading font-semibold py-3 px-6 rounded-2xl flex items-center justify-center gap-1.5 cursor-pointer transition shadow w-full sm:w-auto"
              >
                Confirmer et Payer {formatFCFA(totalAmount)}
                <ShieldCheck className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= OPTIONAL STEP: MOBILE MONEY PIN POPUP SIMULATOR ================= */}
        {stage === 'payment' && momoStep === 2 && (
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Simulation Left Text info */}
            <div className="md:w-1/2">
              <div className="inline-flex items-center gap-1.5 bg-yellow-100 text-[#b45309] border border-yellow-200 rounded-full px-3 py-1 text-[10px] font-bold uppercase mb-4">
                <Sparkles className="w-3.5 h-3.5" /> Simulation Intelligente
              </div>
              <h3 className="font-heading text-lg font-bold text-[#1a1a10] leading-tight">
                Autorisation USSD Requise sur votre mobile
              </h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                Jd’Ashop intègre une passerelle de démonstration. Pour valider l'achat en gros ou détail, veuillez remplir le code PIN factice dans notre simulateur de téléphone portable à droite.
              </p>
              <div className="mt-4 p-4 bg-gray-100 rounded-xl border border-gray-200">
                <div className="text-[11px] font-mono text-gray-700">
                  <span className="font-bold">Détails :</span>
                  <br />- Destinataire : <span className="text-orange-600 font-bold">Jd’Ashop Inc.</span>
                  <br />- Montant : <span className="font-bold">{formatFCFA(totalAmount)}</span>
                  <br />- Méthode : {paymentMethod.replace('_', ' ').toUpperCase()}
                  <br />- Statut : <span className="text-amber-600 font-bold animate-pulse">En attente de PIN USSD</span>
                </div>
              </div>
            </div>

            {/* Simulated Phone UI Screen */}
            <div className="md:w-1/2 flex justify-center py-4 w-full">
              <div className="w-64 bg-slate-900 rounded-[30px] p-3 border-4 border-slate-700 shadow-2xl relative">
                {/* Speaker indicator notch/camera */}
                <div className="w-20 h-4 bg-slate-900 rounded-b-xl absolute top-3 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                  <div className="w-6 h-1 bg-slate-700 rounded-full"></div>
                </div>

                {/* Simulated screen paper */}
                <div className="bg-amber-50 rounded-2xl p-4 pt-8 h-80 flex flex-col justify-between text-[#1a1a10]">
                  <div className="text-center">
                    <Smartphone className="w-8 h-8 text-amber-700 mx-auto mb-2" />
                    <span className="text-[9px] tracking-widest text-amber-800 uppercase font-black block">
                      {paymentMethod.replace('_', ' ').toUpperCase()} SECUR-PIN
                    </span>
                  </div>

                  <form onSubmit={handleMomoPinSubmit} className="space-y-4">
                    <p className="text-[10px] text-center text-gray-700 leading-snug">
                      Autorisez-vous le prélèvement de <strong>{formatFCFA(totalAmount)}</strong> au profit de <strong>Jd’Ashop</strong> ?
                    </p>
                    
                    <div className="space-y-1 text-center">
                      <span className="text-[9px] text-gray-500 block uppercase font-bold">Code PIN (Démonstration : "1234")</span>
                      <input
                        type="password"
                        required
                        value={momoPin}
                        onChange={(e) => setMomoPin(e.target.value.replace(/\D/g, '').slice(0,6))}
                        placeholder="••••"
                        className="w-full bg-white border border-amber-300 rounded-lg px-2 py-1.5 text-center font-bold tracking-widest text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono text-gray-800"
                      />
                    </div>

                    <div className="space-y-1">
                      <button
                        type="submit"
                        className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs py-2 rounded-xl text-center cursor-pointer transition"
                      >
                        Valider l'achat
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMomoStep(1);
                          setStage('payment');
                        }}
                        className="w-full text-center text-[9px] text-gray-500 font-bold hover:underline py-1.5"
                      >
                        Annuler la transaction
                      </button>
                    </div>
                  </form>

                  <div className="text-center text-[7px] text-amber-700 font-semibold tracking-wide">
                    🔒 Système sécurisé de Jd'Ashop
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STAGE 3 : SUBMITTING LOADING ================= */}
        {stage === 'submitting_payment' && (
          <div className="flex flex-col items-center justify-center p-12 text-center h-[350px]">
            <Loader2 className="w-12 h-12 text-orange-600 animate-spin mb-4" />
            <h3 className="font-heading text-lg font-bold text-[#1a1a10]">Paiement de gros en cours...</h3>
            <p className="text-xs text-gray-500 max-w-sm mt-1 leading-relaxed">
              {momoStatusMessage}
            </p>
            <span className="text-[10px] text-orange-600/60 font-mono uppercase tracking-widest mt-6 animate-pulse">
              Ne fermez pas cette fenêtre
            </span>
          </div>
        )}

        {/* ================= STAGE 4 : SUCCESS RECEIPT ================= */}
        {stage === 'success' && completedOrder && (
          <div className="text-center max-w-lg mx-auto p-4 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4 text-emerald-600 animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="mb-2">
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full uppercase tracking-wider block w-fit mx-auto">
                Transaction Confirmée
              </span>
              <h2 className="font-heading text-xl md:text-2xl font-bold text-[#1a1a10] mt-2">
                Merci pour votre soutien !
              </h2>
              <p className="text-xs text-gray-500">
                Votre commande soutient directement les jeunes créateurs d'Afrique sub-saharienne.
              </p>
            </div>

            {/* Receipt Summary Box */}
            <div className="w-full bg-white border border-gray-100 rounded-2xl p-6 text-left my-6 space-y-4 shadow-sm relative">
              <div className="absolute right-4 top-4 text-gray-300">
                <Receipt className="w-10 h-10" />
              </div>

              <div className="border-b border-gray-100 pb-3">
                <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Référence Commande</span>
                <span className="font-mono text-xs font-bold text-gray-800">{completedOrder.id}</span>
                <span className="block text-[10px] text-gray-400 mt-1">Date: {completedOrder.date}</span>
              </div>

              <div className="space-y-1">
                <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Produits achetés</span>
                {completedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-gray-700">
                    <span className="truncate max-w-[250px]">
                      {it.quantity}x {it.productName} {it.isWholesale ? '(En Gros)' : '(Détail)'}
                    </span>
                    <span className="font-bold flex-shrink-0">{formatFCFA(it.price * it.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-3 flex justify-between text-xs font-heading font-extrabold text-[#1a1a10]">
                <span>Total Payé ({completedOrder.paymentMethod.replace('_', ' ').toUpperCase()}) :</span>
                <span>{formatFCFA(completedOrder.total)}</span>
              </div>

              <div className="text-[10px] text-gray-500 bg-amber-500/5 p-3 rounded-lg border border-amber-500/10 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-600 mt-0.5" />
                <div>
                  <strong>Adresse d'expédition :</strong>
                  <br />
                  {completedOrder.customerName} | {completedOrder.customerPhone}
                  <br />
                  {completedOrder.customerAddress}, {completedOrder.customerCity}, {completedOrder.customerCountry}
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed mb-6">
              Une copie de votre facture proforma a été envoyée simulée à <strong>{completedOrder.customerEmail}</strong>. Les jeunes créateurs ont été notifiés et débutent dès à présent la préparation de votre lot en gros/détail.
            </p>

            <a
              href={`https://wa.me/22896955923?text=${encodeURIComponent(
                `Bonjour Jd’Ashop Togo, je viens d'effectuer une commande sur la boutique :\n\n` +
                `*Référence* : ${completedOrder.id}\n` +
                `*Nom* : ${completedOrder.customerName}\n` +
                `*Téléphone* : ${completedOrder.customerPhone}\n` +
                `*Articles* :\n` +
                completedOrder.items.map(it => `- ${it.quantity}x ${it.productName} (${it.isWholesale ? 'Gros' : 'Détail'})`).join('\n') + `\n\n` +
                `*Total* : ${formatFCFA(completedOrder.total)}\n\n` +
                `Merci de valider ma livraison !`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-heading font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition shadow mb-3 hover:scale-[1.01]"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.003 5.324 5.328 0 11.81 0c3.142.001 6.098 1.222 8.322 3.448 2.224 2.226 3.442 5.185 3.442 8.329c-.002 6.488-5.327 11.813-11.81 11.813-2.003-.001-3.973-.515-5.717-1.498L0 24zm6.59-4.846c1.6.95 3.197 1.45 4.7 1.451 5.305 0 9.619-4.314 9.621-9.617a9.55 9.55 0 0 0-2.788-6.791A9.55 9.55 0 0 0 11.81 1.582c-5.305 0-9.62 4.314-9.622 9.618-.001 1.902.486 3.447 1.448 4.948L2.45 21.5l5.447-1.428z" />
              </svg>
              Finaliser et Confirmer via WhatsApp
            </a>

            <button
              id="success-done-btn"
              onClick={handleResetCheckout}
              className="w-full bg-[#1a1a10] hover:bg-orange-600 text-white font-heading font-semibold py-3 px-6 rounded-2xl transition shadow cursor-pointer"
            >
              Retour à la Boutique
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
