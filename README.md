# UstaShop

**UstaShop** — asbob-uskuna, qurilish mollari va xo‘jalik tovarlari uchun online do‘kon va Telegram Mini App platformasi.

## Imkoniyatlar

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons
- **Telegram Mini App & Bot (`tools/telegram_product_bot.js`)**:
  - `.env` orqali istalgan Telegram bot va Mini App URL ulash
  - Botga rasm va narx yuborish orqali katalogga mahsulot qo‘shish
  - Foydalanuvchi kabineti, buyurtmalar kuzatuvi va bildirishnomalar
- **Storefront & Admin (`/admin`)**:
  - Mahsulotlar, kategoriyalar, buyurtmalar, mijozlar, bannerlar, kuponlar va sharhlar boshqaruvi
  - Kun/Tun (Light/Dark) mavzusi hamda ko‘p tilli interfeys (`UZ / RU / EN`)
- **Deploy**: Cloudflare Pages (`cd frontend && npm install && npm run build` -> `frontend/dist`), Vercel (`vercel.json`) yoki Render (`render.yaml`)

## Loyihani ishga tushirish

```bash
# 1. Atrof-muhit sozlamalari (.env)
cp .env.example .env

# 2. Frontendni ishga tushirish
cd frontend
npm install
npm run dev

# 3. Bot va web serverni ishga tushirish (ixtiyoriy)
node tools/telegram_product_bot.js
```
