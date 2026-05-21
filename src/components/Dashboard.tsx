import { useState } from 'react';
import { History, Package, Clock, Truck, CheckCircle2, MapPin, Phone, MessageSquare, AlertCircle, RefreshCw } from 'lucide-react';
import { Order } from '../types';
import { formatFCFA } from './ProductCard';

interface DashboardProps {
  orders: Order[];
  onUpdateOrderStatus?: (orderId: string, status: Order['status']) => void;
}

export default function Dashboard({ orders }: DashboardProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    orders.length > 0 ? orders[0].id : null
  );

  // Fallback initial example order to make the screen rich and instructive upon first load
  const exampleOrder: Order = {
    id: 'CMD-847291',
    date: '14 Mai 2026, 14:32',
    items: [
      {
        productId: 'prod-1',
        productName: 'Chemises Modernes en Imprimé Wax Premium',
        quantity: 15,
        price: 11000,
        isWholesale: true
      },
      {
        productId: 'prod-3',
        productName: 'Tote Bags et Sacs en Rafia Tissé Main',
        quantity: 2,
        price: 24000,
        isWholesale: false
      }
    ],
    subtotal: 165000 + 48000,
    shipping: 15000,
    total: 213000,
    paymentMethod: 'orange_money',
    paymentDetails: {
      phoneNumber: '+221 77 823 45 10'
    },
    status: 'shipped',
    customerName: 'Fatou Ndiaye',
    customerEmail: 'fatou.ndiaye@gmail.com',
    customerPhone: '+221 77 823 45 10',
    customerAddress: 'Avenue Cheikh Anta Diop, Immeuble Horizon',
    customerCity: 'Dakar',
    customerCountry: 'Sénégal'
  };

  const activeOrdersList = orders.length > 0 ? orders : [exampleOrder];
  const activeSelectedId = selectedOrderId || activeOrdersList[0].id;
  const selectedOrder = activeOrdersList.find(o => o.id === activeSelectedId) || activeOrdersList[0];

  // Helper inside component to draw high-fidelity timeline steps based on status
  const getTimelineSteps = (status: Order['status']) => {
    const steps = [
      { label: 'Commande Validée', desc: 'Paiement en ligne reçu, instruction de ramassage émise', completed: true },
      { label: 'Préparation', desc: 'Le lot est emballé en gros/détail par la coopérative', completed: ['processing', 'shipped', 'delivered'].includes(status) },
      { label: 'Hub Logistique', desc: 'Pris en charge au terminal de transit Jd\'Ashop', completed: ['shipped', 'delivered'].includes(status) },
      { label: 'Livraison en cours', desc: 'En cours de distribution à destination', completed: status === 'delivered' || status === 'shipped' },
      { label: 'Remis au destinataire', desc: 'Certificat de réception signé', completed: status === 'delivered' }
    ];
    return steps;
  };

  const steps = getTimelineSteps(selectedOrder.status);

  return (
    <div id="dashboard-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-300">
      
      {/* Title Segment */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] bg-amber-100 text-[#b45309] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Espace Client Sécurisé
          </span>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1a1a10] mt-1.5 flex items-center gap-2">
            <History className="w-6 h-6 text-orange-600" /> Suivi de vos Commandes Jd’Ashop
          </h2>
          <p className="text-xs text-gray-500">
            Consultez l'évolution de la préparation de vos marchandises par les coopératives africaines.
          </p>
        </div>

        {orders.length === 0 && (
          <div className="bg-amber-500/10 border border-amber-500/15 p-3 rounded-2xl flex items-center gap-2 max-w-sm">
            <AlertCircle className="w-5 h-5 text-amber-800 flex-shrink-0" />
            <p className="text-[10px] text-amber-800 leading-normal">
              <strong>Info :</strong> Aucun achat effectué cette session. Nous affichons une <strong>commande témoin</strong> pour que vous testiez le tracking de gros !
            </p>
          </div>
        )}
      </div>

      {/* Grid structure details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Orders list navigation */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">
            Vos Références ({activeOrdersList.length})
          </h3>

          <div className="space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar">
            {activeOrdersList.map((order) => {
              const isSelected = order.id === selectedOrder.id;
              return (
                <button
                  key={order.id}
                  id={`order-tab-${order.id}`}
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-white border-orange-600 shadow-lg ring-1 ring-orange-600/25'
                      : 'bg-white/60 border-gray-150 hover:bg-white hover:border-gray-300'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    order.status === 'delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                  }`}>
                    {order.status === 'delivered' ? <CheckCircle2 className="w-5 h-5" /> : <Package className="w-5 h-5" />}
                  </div>

                  <div className="flex-grow min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <span className="font-mono text-xs font-bold text-gray-800 truncate block">
                        {order.id}
                      </span>
                      <span className="text-[9px] text-gray-400 font-medium">
                        {order.date.split(',')[0]}
                      </span>
                    </div>

                    <div className="text-[10px] text-gray-500 truncate">
                      {order.items.length} produit(s) • {order.customerCity}
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                      <span className="font-heading text-xs font-extrabold text-[#1a1a10]">
                        {formatFCFA(order.total)}
                      </span>
                      <span className={`text-[8px] font-bold uppercase tracking-wide px-2 py-0.5 rounded ${
                        order.status === 'delivered' && 'bg-emerald-100 text-emerald-800'
                      } ${
                        order.status === 'shipped' && 'bg-sky-100 text-sky-800'
                      } ${
                        order.status === 'pending' && 'bg-yellow-100 text-yellow-850'
                      } ${
                        order.status === 'processing' && 'bg-orange-100 text-orange-850'
                      }`}>
                        {order.status === 'pending' && 'En validation'}
                        {order.status === 'processing' && 'Préparation'}
                        {order.status === 'shipped' && 'Expédié / Transit'}
                        {order.status === 'delivered' && 'Livré'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active order tracking detailed panel */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-150 p-6 md:p-8 shadow-sm">
            
            {/* Header invoice details */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-100">
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-bold font-mono">ID Facture : {selectedOrder.id}</span>
                <h3 className="font-heading text-lg font-bold text-[#1a1a10] mt-0.5">
                  Destinataire : {selectedOrder.customerName}
                </h3>
                <span className="text-xs text-gray-400 font-medium">
                  Date d'enregistrement : {selectedOrder.date}
                </span>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 p-2.5 rounded-xl text-xs">
                <Truck className="w-4 h-4 text-orange-600" />
                <div>
                  <span className="block text-[8px] text-gray-400 font-bold uppercase">Transporteur</span>
                  <span className="font-semibold text-gray-700">Jeunesse d'Afrique Relay</span>
                </div>
              </div>
            </div>

            {/* Tracking Stages Stepper */}
            <div className="py-8">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                Évolution de la livraison en temps réel
              </h4>

              <div className="relative pl-6 space-y-6 border-l-2 border-orange-200">
                {steps.map((st, sIdx) => (
                  <div key={sIdx} className="relative">
                    {/* Circle Bullet Badge */}
                    <span className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center transition ${
                      st.completed
                        ? 'bg-orange-600 border-orange-600 text-white'
                        : 'bg-white border-orange-200 text-gray-300'
                    }`} />

                    <div>
                      <h5 className={`font-heading text-xs font-bold flex items-center gap-1.5 ${
                        st.completed ? 'text-gray-950' : 'text-gray-400'
                      }`}>
                        {st.label}
                        {st.completed && sIdx === steps.filter(x => x.completed).length - 1 && (
                          <span className="text-[8px] bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded font-mono uppercase tracking-widest animate-pulse font-bold">
                            Actuel
                          </span>
                        )}
                      </h5>
                      <p className="text-[10px] text-gray-500 mt-0.5 font-medium leading-relaxed">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sub-item breakdowns */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              <h4 className="text-xs font-bold text-[#1a1a10] uppercase tracking-wider">
                Détail du bordereau d'expédition
              </h4>

              <div className="space-y-2">
                {selectedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between text-xs py-1.5 border-b border-gray-50">
                    <span className="font-semibold text-gray-800">
                      {it.quantity}x {it.productName} {it.isWholesale ? '(En Gros)' : '(Détail)'}
                    </span>
                    <span className="font-bold text-gray-800">{formatFCFA(it.price * it.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Total Summary */}
              <div className="pt-2 flex flex-col items-end text-xs space-y-1">
                <div className="flex justify-between w-52 text-gray-500">
                  <span>Sous-total articles :</span>
                  <span className="font-semibold text-gray-700">{formatFCFA(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between w-52 text-gray-500">
                  <span>Frais logistique cargo :</span>
                  <span className="font-semibold text-gray-700">{formatFCFA(selectedOrder.shipping)}</span>
                </div>
                <div className="flex justify-between w-52 pt-1.5 border-t border-dashed border-gray-200 font-heading font-extrabold text-[#1a1a10] text-sm md:text-base">
                  <span>Total Payé :</span>
                  <span>{formatFCFA(selectedOrder.total)}</span>
                </div>
              </div>
            </div>

            {/* Shipping addresses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100 text-xs">
              <div className="space-y-1">
                <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Adresse Terminal Réception</span>
                <p className="font-medium text-gray-800 flex items-start gap-1">
                  <MapPin className="w-4 h-4 text-orange-600 flex-shrink-0" />
                  <span>
                    {selectedOrder.customerAddress}, {selectedOrder.customerCity}, {selectedOrder.customerCountry}
                  </span>
                </p>
              </div>

              <div className="space-y-1">
                <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider">Contact Destinataire</span>
                <p className="font-medium text-gray-800 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-orange-600" />
                  <span>{selectedOrder.customerPhone} | {selectedOrder.customerEmail}</span>
                </p>
              </div>
            </div>

          </div>

          {/* Customer Service & WhatsApp Simulation */}
          <div className="bg-[#1a1a10] text-white p-6 rounded-3xl border border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="font-heading text-sm font-bold text-amber-500 flex items-center justify-center md:justify-start gap-1.5">
                <MessageSquare className="w-4 h-4" /> Une question sur votre envoi en gros ?
              </h4>
              <p className="text-[11px] text-gray-300 max-w-lg">
                Notre assistance Jeunesse d'Afrique est à votre écoute pour coordonner le transport douanier ou pour toute commande de gros spécifique supérieure à 1,000,000 FCFA.
              </p>
            </div>

            <a
              href="https://wa.me/22507000000"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-2xl flex items-center gap-2 cursor-pointer transition flex-shrink-0"
            >
              Contact Service Commercial WhatsApp
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}
