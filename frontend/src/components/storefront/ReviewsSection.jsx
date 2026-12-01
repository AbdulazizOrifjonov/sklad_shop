import React from 'react';
import { Star, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const STORE_NAME = import.meta.env.VITE_STORE_NAME || 'UstaShop';

export default function ReviewsSection() {
  const { t, lang } = useLanguage();

  const highlightsByLang = {
    uz: [
      {
        title: 'Tezkor yetkazib berish',
        desc: 'Buyurtmangiz kelishilgan vaqtda xavfsiz tarzda manzilingizga yetkaziladi.',
        icon: Truck,
      },
      {
        title: 'Tekshirilgan sifat',
        desc: 'Har bir mahsulot jo‘natishdan oldin sifat nazoratidan o‘tkaziladi.',
        icon: ShieldCheck,
      },
      {
        title: 'Qulay to‘lov usullari',
        desc: 'Naqd, plastik karta yoki Click / Payme orqali qulay to‘lov imkoniyati.',
        icon: CreditCard,
      },
      {
        title: 'Qayta bog‘lanish',
        desc: 'Buyurtma holati bo‘yicha shaxsiy kabinetda doimiy bildirishnomalar.',
        icon: Star,
      },
    ],
    ru: [
      {
        title: 'Быстрая доставка',
        desc: 'Заказ бережно и вовремя доставляется по указанному вами адресу.',
        icon: Truck,
      },
      {
        title: 'Проверенное качество',
        desc: 'Каждый товар проходит проверку перед отправкой покупателю.',
        icon: ShieldCheck,
      },
      {
        title: 'Удобная оплата',
        desc: 'Оплата наличными, картой или через Click / Payme при оформлении.',
        icon: CreditCard,
      },
      {
        title: 'Отслеживание заказа',
        desc: 'Уведомления о статусе заказа доступны в личном кабинете.',
        icon: Star,
      },
    ],
    en: [
      {
        title: 'Fast Delivery',
        desc: 'Your order is safely delivered on schedule to your specified address.',
        icon: Truck,
      },
      {
        title: 'Verified Quality',
        desc: 'Every item is checked before dispatch to ensure top condition.',
        icon: ShieldCheck,
      },
      {
        title: 'Flexible Payments',
        desc: 'Pay conveniently by cash, card, Click, or Payme.',
        icon: CreditCard,
      },
      {
        title: 'Order Tracking',
        desc: 'Live order status updates directly in your account dashboard.',
        icon: Star,
      },
    ],
  };

  const items = highlightsByLang[lang] || highlightsByLang.uz;

  return (
    <section className="max-w-[1820px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-12 bg-slate-50 dark:bg-[#050505] border-y border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-brand-500/10 text-brand-500 dark:text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">
            {STORE_NAME}
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('reviews.title', 'Xizmat afzalliklari')}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t('reviews.desc', `${STORE_NAME} platformasi orqali qulay va ishonchli xarid qiling.`)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className="bg-white dark:bg-[#0f0f0f] rounded-2xl p-6 border border-slate-200 dark:border-slate-800/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-500 dark:text-brand-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
