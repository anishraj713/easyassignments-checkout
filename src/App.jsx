import { Lock, HelpCircle, Info, CreditCard, ShieldCheck, ShieldAlert, Check, LockKeyhole, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function App() {
  const [walletApplied, setWalletApplied] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(true);

  // Dynamic Configuration Data via State
  const [orderId] = useState("#EA-26051817205993");
  const [couponCode] = useState("SAVE30");
  const [totalWalletBalance] = useState(20.00);
  const [basePrice] = useState(175.00);
  const [taxRate] = useState(0.10);
  const [creditMaxRate] = useState(0.05);
  const [discountPercentage] = useState(30);
  const [addons] = useState([
    { name: "SMS Updates", originalPrice: 4.99, currentPrice: 0 },
    { name: "Priority Review", originalPrice: 7.99, currentPrice: 0 },
  ]);
  const [merchantLocation] = useState("Wyoming, United States");
  const [merchantName] = useState("\"Nexvanta Consulting LLC\"");

  // Calculated Values
  const taxAmount = basePrice * taxRate;
  const subtotal = basePrice + taxAmount;
  const walletCredit = basePrice * creditMaxRate;
  
  const finalTotal = walletApplied ? subtotal - walletCredit : subtotal;
  const currentWalletDisplayBalance = walletApplied ? totalWalletBalance - walletCredit : totalWalletBalance;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-display text-2xl font-bold text-primary-green tracking-tight">easyassignments</span>
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-lg text-slate-600 font-medium text-xs">
              <LockKeyhole size={14} />
              Secure Checkout
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-500 hover:text-primary-green transition-colors">
              <LockKeyhole size={20} strokeWidth={2.5} />
            </button>
            <button className="p-2 text-slate-500 hover:text-primary-green transition-colors">
              <HelpCircle size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-[1200px] mx-auto w-full px-6 py-8 flex flex-col gap-8">
        
        {/* Billing Notice */}
        <div className="bg-slate-100 border border-slate-200 rounded-xl p-3 flex items-center justify-center gap-2 text-center">
          <Info size={18} className="text-slate-500" />
          <p className="text-sm font-semibold text-slate-600">
            Charges on your card will appear as <span className="text-slate-900 font-bold">{merchantName}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Payment flow */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h1 className="font-display text-3xl font-bold text-slate-900">Complete Your Payment</h1>

            {/* Amount Due Card */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col md:flex-row justify-between md:items-center gap-4 border border-slate-800 card-shadow"
            >
              <div>
                <p className="font-medium text-slate-400 text-sm mb-1">Order ID {orderId}</p>
                <p className="text-xl font-bold font-display">Amount Due</p>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold font-display">${finalTotal.toFixed(2)}</span>
                <span className="text-xl font-bold text-slate-400 font-display uppercase">USD</span>
              </div>
            </motion.div>

            {/* Payment Method Section */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 flex flex-col gap-8 card-shadow">
              <div className="flex justify-between items-center">
                <h2 className="font-display text-xl font-bold text-slate-900">Payment Method</h2>
                <div className="flex items-center gap-1.5 text-slate-500 font-medium text-sm">
                  <LockKeyhole size={16} strokeWidth={2.5} />
                  <span>Secure Stripe Gateway</span>
                </div>
              </div>

              {/* Card Selection */}
              <div className="border-2 border-primary-green/30 bg-primary-green/[0.02] rounded-2xl p-5 flex flex-col gap-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-100 p-2 rounded-lg">
                      <CreditCard className="text-slate-600" size={24} strokeWidth={2.5} />
                    </div>
                    <span className="font-display text-lg font-bold text-slate-900">Debit / Credit Card</span>
                  </div>
                  <div className="w-5 h-5 bg-primary-green rounded-full flex items-center justify-center p-1">
                    <div className="w-full h-full bg-white rounded-full"></div>
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div className="flex gap-2">
                    {['VISA', 'MC', 'AMEX'].map(card => (
                      <div key={card} className="border border-slate-200 bg-white px-2 py-0.5 rounded text-[10px] font-bold text-slate-500 tracking-wider">
                        {card}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    Powered by <span className="text-slate-700 font-bold tracking-tight">stripe</span>
                  </div>
                </div>

                {/* Input Placeholder */}
                <div className="border border-slate-200 rounded-xl p-5 flex items-center justify-between text-slate-400 bg-white">
                  <span className="text-sm font-medium">Payment details secured by Stripe...</span>
                  <LockKeyhole size={18} strokeWidth={2.5} />
                </div>
              </div>

              {/* Pay Button */}
              <button 
                disabled={!termsAccepted}
                className="w-full bg-primary-green text-white font-display text-xl font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-green/90 transition-all shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <LockKeyhole size={22} strokeWidth={3} />
                Pay ${finalTotal.toFixed(2)} USD
              </button>

              <div className="text-slate-500 text-sm font-medium text-center">
                Merchant Location - {merchantLocation}
              </div>

              {/* Trust Badges */}
              <div className="border-t border-slate-100 pt-6 flex flex-wrap justify-between gap-4">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <ShieldCheck size={18} className="text-primary-green" strokeWidth={2.5} />
                  <span className="text-xs font-semibold">SSL Encrypted</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <ShieldCheck size={18} className="text-primary-green" strokeWidth={2.5} />
                  <span className="text-xs font-semibold">Secured by Stripe</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <ShieldAlert size={18} className="text-primary-green" strokeWidth={2.5} />
                  <span className="text-xs font-semibold">No card stored</span>
                </div>
              </div>

              {/* Terms Checkbox */}
              <label className="flex items-start gap-3 pt-6 border-t border-slate-100 cursor-pointer group">
                <input 
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={() => setTermsAccepted(!termsAccepted)}
                  className="sr-only"
                />
                <div className={`w-6 h-6 rounded flex items-center justify-center transition-all shrink-0 border ${termsAccepted ? 'bg-[#3b5998] border-[#3b5998]' : 'bg-white border-slate-300 group-hover:border-primary-green'}`}>
                  <Check size={18} strokeWidth={3.5} className={`text-white transition-opacity ${termsAccepted ? 'opacity-100' : 'opacity-0'}`} />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-medium select-none">
                  I have read and accept <a href="#" onClick={(e) => e.stopPropagation()} className="text-blue-600 hover:underline">Terms & Conditions</a> | <a href="#" onClick={(e) => e.stopPropagation()} className="text-blue-600 hover:underline">Refund Policy</a> | <a href="#" onClick={(e) => e.stopPropagation()} className="text-blue-600 hover:underline">Privacy Policy</a>
                </p>
              </label>
            </div>
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-6 shadow-sm">
              <h3 className="font-display text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">Order Summary</h3>
              
              {/* Line Items */}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600 font-medium">Database Management</span>
                  <span className="font-bold text-slate-900">${basePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-1.5 relative group">
                    <span className="text-slate-600 font-medium">Govt. & Local Taxes ({taxRate * 100}%)</span>
                    <div className="relative">
                      <AlertCircle size={16} className="text-slate-400 cursor-help transition-colors hover:text-slate-700" />
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-900 text-white text-[11px] font-medium leading-relaxed rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-10 translate-y-1 group-hover:translate-y-0">
                        Includes applicable government taxes and regional compliance fee for online services
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-slate-900"></div>
                      </div>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900">${taxAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Add-on Features */}
              <div className="flex flex-col gap-4">
                <span className="text-[11px] font-bold tracking-widest text-[#0b513d] uppercase">Add-on Features</span>
                <div className="space-y-3">
                  {addons.map((addon) => (
                    <div key={addon.name} className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex justify-between items-center">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{addon.name}</p>
                        <p className="text-xs text-slate-400 line-through">${addon.originalPrice.toFixed(2)}</p>
                      </div>
                      <span className="text-primary-green font-extrabold text-sm px-2 py-1 bg-primary-green/10 rounded-lg">FREE</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Promo Box */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Info size={18} fill="#12B159" stroke="white" />
                  <span className="text-xs font-bold text-[#003b19] tracking-tight uppercase">{discountPercentage}% OFF PROMO APPLIED</span>
                </div>
                <span className="font-mono text-[10px] tracking-widest bg-white border border-emerald-200 text-primary-green px-2 py-1 rounded-md font-bold uppercase shadow-sm">{couponCode}</span>
              </div>

              {/* Wallet Integration */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-bold text-slate-900">Apply Wallet Balance</p>
                    <p className="text-xs text-slate-500">Available Balance: ${currentWalletDisplayBalance.toFixed(2)}</p>
                  </div>
                  <div 
                    onClick={() => setWalletApplied(!walletApplied)}
                    className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${walletApplied ? 'bg-primary-green' : 'bg-slate-300'}`}
                  >
                    <motion.div 
                      layout
                      className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"
                      animate={{ x: walletApplied ? 24 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </div>
                </div>
                {walletApplied && (
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                    <span className="font-bold text-primary-green text-sm">Applied Credit (Max {creditMaxRate * 100}%)</span>
                    <span className="font-bold text-slate-900 text-sm">-${walletCredit.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="flex flex-col gap-1 pt-2">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-bold text-slate-900">Total Due</span>
                  <span className="font-display text-3xl font-extrabold text-slate-900">${finalTotal.toFixed(2)}</span>
                </div>
                {walletApplied && (
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 tracking-wide uppercase">
                    <span>Charged to Wallet</span>
                    <span>${walletCredit.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[11px] font-bold text-slate-400 tracking-wide uppercase">
                  <span>Charged to Card</span>
                  <span className="text-slate-900">${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-display text-xl font-bold text-slate-900 tracking-tight">
            easyassignments
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy', 'Security Standards'].map(link => (
              <a key={link} href="#" className="text-xs font-semibold text-slate-400 hover:text-primary-green transition-colors underline decoration-slate-200 underline-offset-4 decoration-1">
                {link}
              </a>
            ))}
          </div>
          <div className="text-[11px] font-medium text-slate-400 text-center md:text-right">
            © 2024 easyassignments. Professional Academic Support.
          </div>
        </div>
      </footer>
    </div>
  );
}
