import React, { useState } from 'react';
import { Check, Star, Loader2 } from 'lucide-react';
import { requestPayment } from '../services/paymentService';
import { useLanguage } from '../contexts/LanguageContext';

interface PricingProps {
  onUpgrade: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onUpgrade }) => {
  const [processing, setProcessing] = useState(false);
  const { t } = useLanguage();

  const handleSubscribe = async () => {
    setProcessing(true);
    try {
      // 1. Mock creating order in backend (usually returns orderId)
      const orderName = "Re:Digest Premium Monthly";
      const amount = 5900;
      
      // 2. Call Mock Payment Gateway
      const success = await requestPayment(amount, orderName);
      
      if (success) {
        alert("Payment Successful! Welcome to Premium.");
        onUpgrade();
      } else {
        alert("Payment canceled or failed.");
      }
    } catch (error) {
      console.error(error);
      alert("System error during payment.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-center">
      <h1 className="text-3xl font-bold text-slate-900 mb-4">{t('pricing.title')}</h1>
      <p className="text-slate-500 mb-12">{t('pricing.subtitle')}</p>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Free Plan */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-slate-900 mb-2">{t('pricing.basic')}</h2>
          <div className="text-4xl font-bold text-slate-900 mb-6">{t('pricing.free')}</div>
          <ul className="space-y-4 text-left mb-8">
            <li className="flex items-center gap-3 text-slate-600 text-sm">
              <Check size={18} className="text-green-500" /> {t('pricing.features.daily')}
            </li>
            <li className="flex items-center gap-3 text-slate-600 text-sm">
              <Check size={18} className="text-green-500" /> {t('pricing.features.basicAi')}
            </li>
            <li className="flex items-center gap-3 text-slate-600 text-sm">
              <Check size={18} className="text-green-500" /> {t('pricing.features.limit')}
            </li>
            <li className="flex items-center gap-3 text-slate-400 text-sm line-through">
              {t('pricing.features.early')}
            </li>
          </ul>
          <button className="w-full py-3 rounded-xl border border-slate-200 font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            {t('pricing.currentPlan')}
          </button>
        </div>

        {/* Premium Plan */}
        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-500 to-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
            {t('pricing.recommended')}
          </div>
          <h2 className="text-xl font-bold text-white mb-2">{t('pricing.premium')}</h2>
          <div className="flex items-end justify-center gap-1 mb-6 text-white">
            <span className="text-4xl font-bold">₩5,900</span>
            <span className="text-slate-400 text-sm mb-1">/ mo</span>
          </div>
          <ul className="space-y-4 text-left mb-8">
            <li className="flex items-center gap-3 text-slate-300 text-sm">
              <div className="bg-indigo-500/20 p-1 rounded-full"><Check size={14} className="text-indigo-400" /></div>
              {t('pricing.features.allBasic')}
            </li>
            <li className="flex items-center gap-3 text-slate-300 text-sm">
              <div className="bg-indigo-500/20 p-1 rounded-full"><Check size={14} className="text-indigo-400" /></div>
              <span className="text-white font-medium">{t('pricing.features.oneHourEarly')}</span>
            </li>
            <li className="flex items-center gap-3 text-slate-300 text-sm">
              <div className="bg-indigo-500/20 p-1 rounded-full"><Check size={14} className="text-indigo-400" /></div>
              <span className="text-white font-medium">{t('pricing.features.unlimited')}</span>
            </li>
            <li className="flex items-center gap-3 text-slate-300 text-sm">
              <div className="bg-indigo-500/20 p-1 rounded-full"><Check size={14} className="text-indigo-400" /></div>
              {t('pricing.features.priority')}
            </li>
          </ul>
          <button 
            onClick={handleSubscribe}
            disabled={processing}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold hover:shadow-lg hover:shadow-indigo-500/25 transition-all flex items-center justify-center gap-2"
          >
            {processing ? (
                <>
                <Loader2 size={18} className="animate-spin"/> {t('pricing.processing')}
                </>
            ) : (
                <>
                {t('pricing.upgradeNow')} <Star size={18} fill="currentColor" />
                </>
            )}
          </button>
          <p className="mt-4 text-xs text-slate-500">{t('pricing.secured')}</p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;