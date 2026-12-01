import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Flame, Star } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const PROMO_TILES = [
  {
    badge: 'Yangi asboblar',
    badgeColor: 'text-[#dc0201] dark:text-red-400',
    title: 'Yangi elektr va qo‘l asboblari',
    desc: 'UstaShop katalogiga qo‘shilgan eng so‘nggi uskunalar',
    link: '/shop?tag=new',
    bgColor: 'bg-red-50/85 dark:bg-[#240a0a]',
    borderColor: 'border-red-200/80 dark:border-red-500/30',
    icon: Sparkles,
    iconBg: 'bg-[#dc0201] text-white',
  },
  {
    badge: 'Ustalar tanlovi',
    badgeColor: 'text-amber-700 dark:text-[#fdd001]',
    title: 'Eng ko‘p sotilgan uskunalar',
    desc: 'Ta’mir va qurilishda sinalgan ommabop jihozlar',
    link: '/shop?tag=bestseller',
    bgColor: 'bg-amber-50/90 dark:bg-[#211b08]',
    borderColor: 'border-amber-200/85 dark:border-[#fdd001]/35',
    icon: Star,
    iconBg: 'bg-[#fdd001] text-slate-950',
  },
  {
    badge: 'Maxsus narxlar',
    badgeColor: 'text-[#dc0201] dark:text-[#fdd001]',
    title: 'Chegirmali asboblar va jihozlar',
    desc: 'Foydali narxlardagi qurilish va xo‘jalik tovarlari',
    link: '/shop?tag=sale',
    bgColor: 'bg-slate-100/90 dark:bg-[#191512]',
    borderColor: 'border-slate-200 dark:border-amber-500/25',
    icon: Flame,
    iconBg: 'bg-slate-900 dark:bg-[#fdd001] text-[#fdd001] dark:text-slate-950',
  },
];

export function PromoTileCard({ tile }) {
  const { t } = useLanguage();
  const Icon = tile.icon || Sparkles;

  return (
    <Link
      to={tile.link}
      className={`group ${tile.bgColor} border ${tile.borderColor} rounded-[20px] p-4 sm:p-5 grid grid-cols-[1fr_auto] items-center gap-3.5 hover:-translate-y-0.5 transition-transform`}
    >
      <div className="min-w-0">
        <div className={`text-[11px] font-bold uppercase tracking-wider ${tile.badgeColor}`}>
          {tile.badge}
        </div>
        <div className="mt-1 sm:mt-1.5 text-lg sm:text-[20px] font-extrabold leading-tight tracking-tight text-slate-950 dark:text-white">
          {tile.title}
        </div>
        <div className="mt-1 text-[12px] text-slate-600 dark:text-slate-300">{tile.desc}</div>
        <div className="mt-2 sm:mt-2.5 inline-flex items-center gap-1 text-[12px] font-bold text-slate-950 dark:text-white group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors">
          {t('promo.go', 'Ko‘rish')} <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className={`w-16 h-16 rounded-2xl ${tile.iconBg} flex items-center justify-center shrink-0 border border-black/5 dark:border-slate-700`}>
        <Icon className="w-7 h-7" />
      </div>
    </Link>
  );
}

export default function PromoTiles({ embedded = false }) {
  const grid = (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
      {PROMO_TILES.map((tile, i) => (
        <PromoTileCard key={i} tile={tile} />
      ))}
    </div>
  );

  if (embedded) return grid;

  return (
    <section className="max-w-[1820px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pb-10">
      {grid}
    </section>
  );
}
