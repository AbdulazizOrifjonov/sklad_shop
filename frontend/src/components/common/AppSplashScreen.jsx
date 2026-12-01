import React, { useState, useEffect } from 'react';

export default function AppSplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setFading(true);
    }, 550);

    const timer2 = setTimeout(() => {
      setVisible(false);
    }, 900);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-white dark:bg-[#0a0a0c] flex flex-col items-center justify-center transition-opacity duration-350 ease-out select-none pointer-events-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center px-6">
        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-5 rounded-full bg-[#fdd001]/35 dark:bg-[#fdd001]/20 blur-xl animate-pulse" />
          <img
            src="/ustashop-logo.png"
            alt="UstaShop"
            className="relative h-24 w-24 sm:h-28 sm:w-28 object-contain animate-pulse drop-shadow-md"
          />
        </div>

        <div className="w-36 h-1.5 bg-amber-100 dark:bg-slate-800 rounded-full overflow-hidden mt-6">
          <div className="w-1/2 h-full bg-[#dc0201] dark:bg-[#fdd001] rounded-full animate-[brandBar_1.2s_ease-in-out_infinite_alternate]" />
        </div>
      </div>
    </div>
  );
}
