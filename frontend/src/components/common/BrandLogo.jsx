import React from 'react';

const STORE_NAME = import.meta.env.VITE_STORE_NAME || 'UstaShop';

export default function BrandLogo({ size = 'md', showTagline = false, darkSurface = false }) {
  const imgSize =
    size === 'lg'
      ? 'h-16 w-16 sm:h-20 sm:w-20'
      : size === 'sm'
      ? 'h-9 w-9 sm:h-10 sm:w-10'
      : 'h-10 w-10 sm:h-12 sm:w-12';

  const titleClass =
    size === 'lg'
      ? 'text-2xl sm:text-3xl'
      : size === 'sm'
      ? 'text-base sm:text-lg'
      : 'text-lg sm:text-xl';

  const primaryColor = darkSurface ? 'text-white' : 'text-slate-950 dark:text-white';
  const subColor = darkSurface ? 'text-amber-300/90' : 'text-slate-500 dark:text-amber-300/80';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0 select-none" title={STORE_NAME}>
      <img
        src="/ustashop-logo.png"
        alt={STORE_NAME}
        className={`${imgSize} object-contain shrink-0 drop-shadow-xs`}
      />
      <div className="flex flex-col leading-none">
        <span className={`${titleClass} font-black tracking-tight ${primaryColor}`}>
          Usta<span className="text-[#dc0201] dark:text-[#fdd001]">Shop</span>
        </span>
        {showTagline && (
          <span className={`hidden sm:block text-[10px] font-bold uppercase tracking-wider mt-0.5 ${subColor}`}>
            Asbob-uskuna • Do‘kon
          </span>
        )}
      </div>
    </div>
  );
}
