import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const STORE_NAME = import.meta.env.VITE_STORE_NAME || 'UstaShop';
const TELEGRAM_URL = import.meta.env.VITE_TELEGRAM_URL || '';

export default function VIPBanner() {
  const [visible, setVisible] = useState(true);
  const { t } = useLanguage();

  if (!visible) return null;

  const content = (
    <>
      <span className="font-black bg-[#fdd001] border border-amber-300 px-2.5 py-0.5 rounded-md text-[11px] uppercase tracking-wider text-slate-950 shadow-xs">
        {STORE_NAME}
      </span>
      <span className="hidden sm:inline font-semibold text-slate-100">
        {t('vip.text', `${STORE_NAME} — professional asbob-uskunalar, qurilish jihozlari va tezkor yetkazib berish!`)}
      </span>
      <span className="sm:hidden font-semibold text-slate-100">
        {t('vip.textMobile', `${STORE_NAME} — Asboblar Do‘koni!`)}
      </span>
      <span className="font-extrabold text-[#fdd001] underline underline-offset-2 ml-1">
        {t('vip.join', 'Katalog →')}
      </span>
    </>
  );

  return (
    <div className="relative bg-gradient-to-r from-[#1a1506] via-[#141210] to-[#260707] dark:from-[#120f05] dark:via-black dark:to-[#1b0505] text-white py-1.5 border-b border-[#fdd001]/35 transition-colors duration-200">
      <div className="max-w-[1820px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between">
        {TELEGRAM_URL ? (
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
          >
            {content}
          </a>
        ) : (
          <Link
            to="/shop"
            className="flex-1 text-center flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
          >
            {content}
          </Link>
        )}
        <button
          onClick={() => setVisible(false)}
          className="p-1 text-white/80 hover:text-[#fdd001] transition-colors cursor-pointer rounded-md hover:bg-white/10"
          aria-label="Yopish"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
