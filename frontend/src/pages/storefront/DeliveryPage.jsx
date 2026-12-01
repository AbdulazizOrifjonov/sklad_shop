import React from 'react';
import { Truck, CreditCard, ShieldCheck, Clock, Building } from 'lucide-react';

const STORE_NAME = import.meta.env.VITE_STORE_NAME || 'UstaShop';

export default function DeliveryPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 transition-colors duration-200">
      <h1 className="text-3xl font-black text-slate-950 dark:text-white mb-2 tracking-tight">
        Yetkazib berish va to‘lov shartlari
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 font-medium">
        {STORE_NAME} barcha mijozlarga qulay va tezkor xizmatni taqdim etadi.
      </p>

      {/* Grid of 3 Information Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 rounded-2xl bg-slate-100/50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800/50 shadow-xs transition-colors">
          <Truck className="w-8 h-8 text-[var(--color-primary-500)] dark:text-white mb-3" />
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-1">Tezkor yetkazib berish</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Shahar va viloyatlar bo‘ylab kelishilgan muddatda manzilingizgacha yetkazib beriladi.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-brand-50/70 dark:bg-brand-950/20 border border-brand-100 dark:border-brand-900/50 shadow-xs transition-colors">
          <CreditCard className="w-8 h-8 text-brand-500 dark:text-brand-400 mb-3" />
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-1">Barcha to‘lov turlari</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Click, Payme, Uzcard, Humo, naqd pul yoki hisob-faktura orqali to‘lash imkoniyati.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 shadow-xs transition-colors">
          <ShieldCheck className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-3" />
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-1">100% Sifat kafolati</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Barcha mahsulotlar tekshirilib, sifat kafolati bilan taqdim etiladi.
          </p>
        </div>
      </div>

      {/* Detailed Info */}
      <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300">
        <div id="b2b" className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <Building className="w-5 h-5 text-[var(--color-primary-500)] dark:text-white" />
            Ulgurji va korporativ hamkorlik
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Tashkilotlar va ulgurji xaridorlar uchun shartnoma va elektron hisob-faktura asosida xizmat ko‘rsatiladi.
          </p>
        </div>

        <div id="warranty" className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
          <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <Clock className="w-5 h-5 text-[var(--color-primary-500)] dark:text-white" />
            Buyurtmalarni qabul qilish vaqti
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Buyurtmalar sayt va Telegram Mini App orqali har kuni qabul qilinadi va operator tomonidan tasdiqlanadi.
          </p>
        </div>
      </div>
    </div>
  );
}
