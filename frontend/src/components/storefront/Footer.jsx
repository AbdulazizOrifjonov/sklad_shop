import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Send, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import BrandLogo from '../common/BrandLogo';

const STORE_NAME = import.meta.env.VITE_STORE_NAME || 'UstaShop';
const TELEGRAM_URL = import.meta.env.VITE_TELEGRAM_URL || '';
const TELEGRAM_HANDLE = import.meta.env.VITE_TELEGRAM_HANDLE || '';
const STORE_PHONE = import.meta.env.VITE_STORE_PHONE || '';
const STORE_EMAIL = import.meta.env.VITE_STORE_EMAIL || '';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-10 sm:pt-12 pb-24 md:pb-8 border-t border-slate-800">
      <div className="mx-auto max-w-[1820px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-8 sm:pb-10">
          {/* Col 1: About & Contacts */}
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-3">
              <BrandLogo size="md" showTagline darkSurface />
            </div>
            <p className="text-xs leading-relaxed text-slate-400 mb-4">
              {t('footer.desc', `${STORE_NAME} — zamonaviy online savdo platformasi.`)}
            </p>
            <div className="flex flex-col gap-2.5 text-xs">
              {STORE_PHONE && (
                <a
                  href={`tel:${STORE_PHONE.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-400" />
                  {STORE_PHONE}
                </a>
              )}
              {TELEGRAM_URL && (
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Send className="w-4 h-4 text-brand-400" />
                  {TELEGRAM_HANDLE || 'Telegram'}
                </a>
              )}
              {STORE_EMAIL && (
                <a
                  href={`mailto:${STORE_EMAIL}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-emerald-400" />
                  {STORE_EMAIL}
                </a>
              )}
              <span className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-amber-400" />
                {t('footer.address', 'O‘zbekiston')}
              </span>
            </div>
          </div>

          {/* Col 2: Catalog Links */}
          <div>
            <h6 className="text-white text-sm font-bold mb-3 tracking-wide">{t('footer.catalog')}</h6>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link to="/shop?category=asosiy" className="hover:text-white transition-colors">
                  {t('cat.asosiy', 'Asosiy mahsulotlar')}
                </Link>
              </li>
              <li>
                <Link to="/shop?tag=new" className="hover:text-white transition-colors">
                  {t('nav.new', 'Yangiliklar')}
                </Link>
              </li>
              <li>
                <Link to="/shop?tag=bestseller" className="hover:text-white transition-colors">
                  {t('nav.popular', 'Ommabop')}
                </Link>
              </li>
              <li>
                <Link to="/shop?tag=sale" className="hover:text-white transition-colors">
                  {t('nav.deals', 'Aksiyalar')}
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-white transition-colors font-semibold text-slate-300">
                  {t('drawer.viewAll')} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h6 className="text-white text-sm font-bold mb-3 tracking-wide">{t('footer.company')}</h6>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link to="/delivery" className="hover:text-white transition-colors">
                  {t('nav.delivery')}
                </Link>
              </li>
              <li>
                <Link to="/delivery#b2b" className="hover:text-white transition-colors">
                  {t('nav.b2b')}
                </Link>
              </li>
              <li>
                <Link to="/delivery#warranty" className="hover:text-white transition-colors">
                  {t('trust.badge2Title')}
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors text-slate-500">
                  {t('topbar.admin')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Account & Payments */}
          <div>
            <h6 className="text-white text-sm font-bold mb-3 tracking-wide">{t('footer.customers')}</h6>
            <ul className="flex flex-col gap-2 text-xs mb-4">
              <li>
                <Link to="/account" className="hover:text-white transition-colors">
                  {t('header.login')}
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  {t('header.wishlist')}
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-white transition-colors">
                  {t('header.compare')}
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors font-semibold text-slate-300">
                  {t('header.cart')}
                </Link>
              </li>
            </ul>

            <div className="pt-2 border-t border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-2">
                {t('footer.payments')}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-1 rounded-md bg-slate-800 text-[10px] font-bold text-slate-300">Click</span>
                <span className="px-2 py-1 rounded-md bg-slate-800 text-[10px] font-bold text-slate-300">Payme</span>
                <span className="px-2 py-1 rounded-md bg-slate-800 text-[10px] font-bold text-slate-300">Uzcard</span>
                <span className="px-2 py-1 rounded-md bg-slate-800 text-[10px] font-bold text-slate-300">Humo</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {STORE_NAME}. {t('footer.rights')}</p>
          <p className="flex items-center gap-2">
            <span>{t('footer.vatRegistered')}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
