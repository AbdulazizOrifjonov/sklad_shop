/**
 * UstaShop — Telegram Product Bot & Mini App Launcher
 * Configure TELEGRAM_BOT_TOKEN and MINI_APP_URL in .env
 */

const fs = require('fs');
const path = require('path');
const http = require('http');

const ROOT_DIR = path.resolve(__dirname, '..');
const FRONTEND_DIR = path.join(ROOT_DIR, 'frontend');
const UPLOADS_DIR = path.join(FRONTEND_DIR, 'public', 'uploads');
const DIST_DIR = path.join(FRONTEND_DIR, 'dist');
const DIST_UPLOADS_DIR = path.join(DIST_DIR, 'uploads');
const PUBLIC_DATA_PATH = path.join(FRONTEND_DIR, 'public', 'data', 'products.json');
const DIST_DATA_PATH = path.join(DIST_DIR, 'data', 'products.json');
const PUBLIC_CUSTOMERS_PATH = path.join(FRONTEND_DIR, 'public', 'data', 'customers.json');
const DIST_CUSTOMERS_PATH = path.join(DIST_DIR, 'data', 'customers.json');
const BOT_ORDERS_PATH = path.join(__dirname, 'bot_orders.json');
const PUBLIC_ORDERS_PATH = path.join(FRONTEND_DIR, 'public', 'data', 'orders.json');
const DIST_ORDERS_PATH = path.join(DIST_DIR, 'data', 'orders.json');
const BOT_NOTIFICATIONS_PATH = path.join(__dirname, 'bot_notifications.json');
const PUBLIC_NOTIFICATIONS_PATH = path.join(FRONTEND_DIR, 'public', 'data', 'notifications.json');
const DIST_NOTIFICATIONS_PATH = path.join(DIST_DIR, 'data', 'notifications.json');
const MOCK_DATA_PATH = path.join(FRONTEND_DIR, 'src', 'services', 'mockData.js');
const BOT_CONFIG_PATH = path.join(__dirname, 'bot_config.json');

// Load .env from project root if present
const ENV_PATH = path.join(ROOT_DIR, '.env');
if (fs.existsSync(ENV_PATH)) {
  for (const line of fs.readFileSync(ENV_PATH, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
    }
  }
}

const STORE_NAME = (process.env.STORE_NAME || process.env.VITE_STORE_NAME || 'UstaShop').trim();
const REQUIRED_CHANNEL = (process.env.REQUIRED_CHANNEL || '').trim();
const REQUIRED_CHANNEL_URL = (
  process.env.REQUIRED_CHANNEL_URL ||
  (REQUIRED_CHANNEL ? `https://t.me/${REQUIRED_CHANNEL.replace(/^@/, '')}` : '')
).trim();

function readJsonArray(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (_) {}
  return [];
}

function writeDualDataJson(botFilePath, publicFilePath, distFilePath, data) {
  try {
    const formatted = JSON.stringify(data, null, 2);
    if (botFilePath) fs.writeFileSync(botFilePath, formatted, 'utf8');
    fs.mkdirSync(path.dirname(publicFilePath), { recursive: true });
    fs.writeFileSync(publicFilePath, formatted, 'utf8');
    if (fs.existsSync(DIST_DIR)) {
      fs.mkdirSync(path.dirname(distFilePath), { recursive: true });
      fs.writeFileSync(distFilePath, formatted, 'utf8');
    }
  } catch (err) {
    console.warn(`Could not sync ${path.basename(publicFilePath)}:`, err.message);
  }
}

function loadBotConfig() {
  try {
    if (fs.existsSync(BOT_CONFIG_PATH)) {
      const raw = fs.readFileSync(BOT_CONFIG_PATH, 'utf8').replace(/^\uFEFF/, '');
      const parsed = JSON.parse(raw);
      return { users: {}, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
    }
  } catch (_) {}
  return { users: {} };
}

function saveBotConfig(cfg) {
  try {
    fs.writeFileSync(BOT_CONFIG_PATH, JSON.stringify(cfg, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not save bot_config.json:', err.message);
  }
  syncCustomersToJson(cfg);
}

function syncCustomersToJson(cfg) {
  try {
    const customers = Object.values(cfg.users || {})
      .filter(u => u && String(u.chatId) !== 'usr_admin' && u.source !== 'admin' && (u.firstName || u.phone))
      .map(u => {
        const fullName = [u.firstName, u.lastName].filter(Boolean).join(' ').trim() || u.username || 'Mijoz';
        return {
          _id: `tg_${u.chatId}`,
          id: `tg_${u.chatId}`,
          chatId: u.chatId,
          fullName,
          name: fullName,
          firstName: u.firstName || '',
          lastName: u.lastName || '',
          phone: u.phone || '',
          username: u.username || '',
          avatar: u.customAvatar || u.telegramAvatar || u.avatar || '',
          city: u.username ? `@${u.username}` : 'Telegram Bot',
          address: u.username ? `Telegram: @${u.username}` : 'Telegram Bot orqali',
          ordersCount: 0,
          totalSpent: 0,
          status: u.subscribed ? 'Tasdiqlangan' : 'Ro‘yxatdan o‘tgan',
          subscribed: Boolean(u.subscribed),
          registeredAt: u.registeredAt ? String(u.registeredAt).slice(0, 10) : new Date().toISOString().slice(0, 10),
          source: 'telegram_bot'
        };
      });

    writeDualDataJson(null, PUBLIC_CUSTOMERS_PATH, DIST_CUSTOMERS_PATH, customers);
  } catch (err) {
    console.warn('Could not sync customers.json:', err.message);
  }
}

function getMiniAppUrlForUser(chatId, subPath = '') {
  if (!MINI_APP_URL.startsWith('https://')) return '';
  try {
    const u = new URL(MINI_APP_URL);
    if (subPath) {
      u.pathname = subPath.startsWith('/') ? subPath : `/${subPath}`;
    }
    if (chatId) u.searchParams.set('tg_id', String(chatId));
    return u.toString();
  } catch (_) {
    return MINI_APP_URL;
  }
}

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}
fs.mkdirSync(path.dirname(PUBLIC_DATA_PATH), { recursive: true });

// Supabase client initialization (optional, configured via environment variables)
let supabase = null;
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
if (SUPABASE_URL && SUPABASE_KEY) {
  try {
    const { createClient } = require(path.join(FRONTEND_DIR, 'node_modules', '@supabase/supabase-js'));
    supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
  } catch (e) {
    console.warn('Supabase client module loading warning:', e.message);
  }
}

// Helper lookup & notifications utilities
const ORDER_STATUS_META = {
  new: {
    emoji: '🛍',
    label: 'Buyurtma qabul qilindi',
    message: 'Buyurtmangiz qabul qilindi! Tez orada operatorimiz bog‘lanadi.'
  },
  processing: {
    emoji: '📦',
    label: 'Tayyorlanmoqda',
    message: 'Buyurtmangiz tasdiqlandi va omborda jo‘natishga tayyorlanmoqda.'
  },
  shipped: {
    emoji: '🚚',
    label: 'Yo‘lga chiqdi',
    message: 'Kuryer buyurtmangizni olib yo‘lga chiqdi! Tez orada yetkazib beriladi.'
  },
  delivered: {
    emoji: '✅',
    label: 'Yetkazib berildi',
    message: 'Buyurtmangiz muvaffaqiyatli yetkazib berildi! Xaridingiz uchun rahmat — endi profilingizda sharh qoldirishingiz mumkin.'
  },
  cancelled: {
    emoji: '❌',
    label: 'Bekor qilindi',
    message: 'Buyurtmangiz bekor qilindi. Qo‘shimcha ma’lumot uchun administratorga murojaat qiling.'
  }
};

function normalizeShortPhone(p) {
  return String(p || '').replace(/\D/g, '').slice(-9);
}

function findCustomerRecord({ chatId, phone }, cfg) {
  const users = Object.values(cfg.users || {});
  if (chatId) {
    const byId = cfg.users?.[String(chatId)] || users.find((u) => String(u.chatId) === String(chatId));
    if (byId) return byId;
  }
  const targetPhone = normalizeShortPhone(phone);
  if (targetPhone && targetPhone.length >= 7) {
    return users.find((u) => normalizeShortPhone(u.phone) === targetPhone) || null;
  }
  return null;
}

function saveAvatarBuffer(relFileName, buffer) {
  const localDest = path.join(UPLOADS_DIR, relFileName);
  fs.mkdirSync(path.dirname(localDest), { recursive: true });
  fs.writeFileSync(localDest, buffer);
  if (fs.existsSync(DIST_DIR)) {
    const distDest = path.join(DIST_UPLOADS_DIR, relFileName);
    fs.mkdirSync(path.dirname(distDest), { recursive: true });
    fs.writeFileSync(distDest, buffer);
  }
  return `/uploads/${relFileName.replace(/\\/g, '/')}`;
}

function appendNotificationRecord(entry) {
  const list = readJsonArray(BOT_NOTIFICATIONS_PATH);
  const item = {
    id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    read: false,
    createdAt: new Date().toISOString(),
    ...entry
  };
  list.unshift(item);
  const trimmed = list.slice(0, 250);
  writeDualDataJson(BOT_NOTIFICATIONS_PATH, PUBLIC_NOTIFICATIONS_PATH, DIST_NOTIFICATIONS_PATH, trimmed);
  return item;
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 8 * 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(payload));
}

async function sendOrderTelegramAlert(chatId, htmlText) {
  if (!chatId) return false;
  const accountUrl = getMiniAppUrlForUser(chatId, '/account');
  const payload = {
    chat_id: Number(chatId) || chatId,
    parse_mode: 'HTML',
    text: htmlText
  };
  if (accountUrl) {
    payload.reply_markup = {
      inline_keyboard: [[
        { text: '📋 Buyurtmalar va eslatmalar', web_app: { url: accountUrl } }
      ]]
    };
  }
  const r = await sendTelegram('sendMessage', payload);
  return Boolean(r?.ok);
}

// Health-check & Bot Sync HTTP listener (gracefully handles busy ports)
const PORT = Number(process.env.PORT || 5001);
const healthServer = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  try {
    if (urlPath === '/bot-api/health') {
      const isWebhook = Boolean((process.env.RENDER || process.env.RENDER_EXTERNAL_URL) && BOT_TOKEN && MINI_APP_URL.startsWith('https://'));
      return sendJson(res, 200, {
        ok: true,
        service: 'usta-shop-bot',
        storeName: STORE_NAME,
        hasBotToken: Boolean(BOT_TOKEN),
        miniAppUrl: MINI_APP_URL || null,
        mode: isWebhook ? 'webhook' : (BOT_TOKEN ? 'polling' : 'web_only')
      });
    }

    if (urlPath === '/bot-api/telegram-webhook' && req.method === 'POST') {
      const update = await parseJsonBody(req);
      handleUpdate(update).catch((err) => console.error('Webhook handleUpdate error:', err.message));
      return sendJson(res, 200, { ok: true });
    }

    if (urlPath === '/bot-api/customer/avatar' && req.method === 'POST') {
      const body = await parseJsonBody(req);
      const cfg = loadBotConfig();
      if (!cfg.users) cfg.users = {};

      let rec = findCustomerRecord({ chatId: body.chatId, phone: body.phone }, cfg);
      const key = rec ? String(rec.chatId) : String(body.chatId || body.userId || '').replace(/^tg_/, '');
      if (!key) {
        return sendJson(res, 400, { success: false, message: 'chatId or phone required' });
      }
      if (!rec) {
        rec = {
          chatId: Number(key) || key,
          userId: Number(key) || key,
          firstName: body.name ? String(body.name).split(' ')[0] : 'Mijoz',
          lastName: body.name ? String(body.name).split(' ').slice(1).join(' ') : '',
          phone: body.phone || '',
          username: body.username || '',
          step: 'completed',
          subscribed: true
        };
      }

      if (body.remove || !body.avatar) {
        rec.customAvatar = '';
        rec.avatar = rec.telegramAvatar || '';
      } else {
        const str = String(body.avatar);
        const match = str.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
        if (match) {
          const ext = match[1] === 'png' ? 'png' : 'jpg';
          const buffer = Buffer.from(match[2], 'base64');
          const safeKey = String(key).replace(/[^a-zA-Z0-9_-]/g, '_');
          const relPath = `avatars/custom_${safeKey}_${Date.now()}.${ext}`;
          rec.customAvatar = saveAvatarBuffer(relPath, buffer);
          rec.avatar = rec.customAvatar;
        } else {
          rec.customAvatar = str;
          rec.avatar = str;
        }
      }

      cfg.users[String(rec.chatId)] = rec;
      saveBotConfig(cfg);
      return sendJson(res, 200, { success: true, avatar: rec.avatar || '' });
    }

    if (urlPath === '/bot-api/orders' && req.method === 'POST') {
      const body = await parseJsonBody(req);
      const order = body.order || body;
      if (!order || (!order.id && !order.orderNumber)) {
        return sendJson(res, 400, { success: false, message: 'Invalid order payload' });
      }

      const cfg = loadBotConfig();
      const matchedUser = findCustomerRecord({
        chatId: order.chatId || body.chatId,
        phone: order.customerDetails?.phone || order.customer_phone
      }, cfg);
      const chatId = order.chatId || body.chatId || matchedUser?.chatId || null;
      const phone = order.customerDetails?.phone || order.customer_phone || matchedUser?.phone || '';

      const savedOrder = { ...order, ...(chatId ? { chatId } : {}) };
      const orders = readJsonArray(BOT_ORDERS_PATH);
      const idx = orders.findIndex(
        (o) => (o.id && o.id === savedOrder.id) || (o.orderNumber && o.orderNumber === savedOrder.orderNumber)
      );
      if (idx !== -1) orders[idx] = { ...orders[idx], ...savedOrder };
      else orders.unshift(savedOrder);
      writeDualDataJson(BOT_ORDERS_PATH, PUBLIC_ORDERS_PATH, DIST_ORDERS_PATH, orders.slice(0, 300));

      const statusInfo = ORDER_STATUS_META.new;
      const totalFormatted = new Intl.NumberFormat('ru-RU').format(Number(savedOrder.totalAmount || savedOrder.total_amount || 0));
      const itemLines = Array.isArray(savedOrder.items)
        ? savedOrder.items.slice(0, 5).map((it) => `• ${it.title} × ${it.quantity}`).join('\n')
        : '';

      appendNotificationRecord({
        chatId: chatId || null,
        phone,
        orderId: savedOrder.id || savedOrder._id,
        orderNumber: savedOrder.orderNumber || savedOrder.order_number,
        type: 'order_created',
        status: 'new',
        title: `${statusInfo.emoji} ${statusInfo.label}: ${savedOrder.orderNumber || ''}`.trim(),
        message: `${statusInfo.message} Jami: ${totalFormatted} so‘m.`
      });

      let telegramNotified = false;
      if (chatId) {
        const addressText = [savedOrder.customerDetails?.city, savedOrder.customerDetails?.address]
          .filter(Boolean)
          .join(', ');
        const text =
          `${statusInfo.emoji} <b>Buyurtmangiz qabul qilindi!</b>\n\n` +
          `🆔 <b>Buyurtma №:</b> <code>${savedOrder.orderNumber}</code>\n` +
          (itemLines ? `📦 <b>Mahsulotlar:</b>\n${itemLines}\n` : '') +
          `💰 <b>Jami summa:</b> ${totalFormatted} so‘m\n` +
          (addressText ? `📍 <b>Manzil:</b> ${addressText}\n` : '') +
          `\nHolat o‘zgarishlari va eslatmalar ushbu bot va Mini App profilingizga yuboriladi.`;
        telegramNotified = await sendOrderTelegramAlert(chatId, text);
      }

      return sendJson(res, 200, { success: true, order: savedOrder, telegramNotified });
    }

    if (urlPath === '/bot-api/orders/status' && (req.method === 'POST' || req.method === 'PUT')) {
      const body = await parseJsonBody(req);
      const { orderId, newStatus } = body;
      if (!orderId || !newStatus) {
        return sendJson(res, 400, { success: false, message: 'orderId and newStatus required' });
      }

      const cfg = loadBotConfig();
      const orders = readJsonArray(BOT_ORDERS_PATH);
      const idx = orders.findIndex(
        (o) => o.id === orderId || o._id === orderId || o.orderNumber === orderId
      );

      let order = idx !== -1 ? orders[idx] : null;
      if (order) {
        order.orderStatus = newStatus;
        order.order_status = newStatus;
        order.updatedAt = new Date().toISOString();
        orders[idx] = order;
        writeDualDataJson(BOT_ORDERS_PATH, PUBLIC_ORDERS_PATH, DIST_ORDERS_PATH, orders);
      }

      const phone = body.phone || order?.customerDetails?.phone || order?.customer_phone || '';
      const matchedUser = findCustomerRecord({ chatId: body.chatId || order?.chatId, phone }, cfg);
      const chatId = body.chatId || order?.chatId || matchedUser?.chatId || null;
      const orderNum = body.orderNumber || order?.orderNumber || orderId;
      const meta = ORDER_STATUS_META[newStatus] || {
        emoji: '🔔',
        label: `Holat: ${newStatus}`,
        message: 'Buyurtmangiz holati yangilandi.'
      };

      appendNotificationRecord({
        chatId: chatId || null,
        phone,
        orderId: order?.id || orderId,
        orderNumber: orderNum,
        type: 'order_status',
        status: newStatus,
        title: `${meta.emoji} ${orderNum} — ${meta.label}`,
        message: meta.message
      });

      if (newStatus === 'delivered' && Array.isArray(order?.items) && order.items.length > 0) {
        const firstItem = order.items[0];
        appendNotificationRecord({
          chatId: chatId || null,
          phone,
          orderId: order?.id || orderId,
          orderNumber: orderNum,
          productId: firstItem.product || firstItem.productId || firstItem.id || firstItem._id,
          productTitle: firstItem.title,
          productImage: firstItem.image || '',
          productPrice: firstItem.price || 0,
          type: 'review_reminder',
          status: 'delivered',
          title: `⭐ ${firstItem.title} haqida fikr qoldiring`,
          message: `Siz xarid qilgan «${firstItem.title}» yetkazib berildi. Taassurotingiz bilan o‘rtoqlashing!`
        });
      }

      let telegramNotified = false;
      if (chatId) {
        const text =
          `${meta.emoji} <b>Buyurtma holati yangilandi!</b>\n\n` +
          `🆔 <b>Buyurtma №:</b> <code>${orderNum}</code>\n` +
          `📌 <b>Yangi holat:</b> ${meta.label}\n\n` +
          `${meta.message}`;
        telegramNotified = await sendOrderTelegramAlert(chatId, text);
      }

      return sendJson(res, 200, { success: true, telegramNotified });
    }

    if (urlPath === '/bot-api/notifications/read' && req.method === 'POST') {
      const body = await parseJsonBody(req);
      const list = readJsonArray(BOT_NOTIFICATIONS_PATH);
      const targetPhone = normalizeShortPhone(body.phone);
      let changed = false;

      const updated = list.map((n) => {
        if (body.notificationId && n.id === body.notificationId) {
          changed = true;
          return { ...n, read: true };
        }
        if (body.markAll) {
          const matchesChat = body.chatId && String(n.chatId) === String(body.chatId);
          const matchesPhone = targetPhone && normalizeShortPhone(n.phone) === targetPhone;
          if (matchesChat || matchesPhone || (!body.chatId && !targetPhone)) {
            changed = true;
            return { ...n, read: true };
          }
        }
        return n;
      });

      if (changed) {
        writeDualDataJson(BOT_NOTIFICATIONS_PATH, PUBLIC_NOTIFICATIONS_PATH, DIST_NOTIFICATIONS_PATH, updated);
      }
      return sendJson(res, 200, { success: true });
    }
  } catch (err) {
    console.error('Bot HTTP API error:', err.message);
    return sendJson(res, 500, { success: false, message: err.message });
  }

  // Serve built frontend static assets (frontend/dist) + SPA React Router fallback
  try {
    const MIME_TYPES = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.mjs': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.webp': 'image/webp',
      '.gif': 'image/gif',
      '.svg': 'image/svg+xml',
      '.ico': 'image/x-icon',
      '.woff': 'font/woff',
      '.woff2': 'font/woff2',
      '.txt': 'text/plain; charset=utf-8'
    };

    let safeRel = '';
    try {
      safeRel = path.posix
        .normalize(decodeURIComponent(urlPath))
        .replace(/^(\.\.(\/|\\|$))+/, '')
        .replace(/^\/+/, '');
    } catch (_) {
      safeRel = '';
    }

    const candidates = [];
    if (!safeRel) {
      candidates.push(path.join(DIST_DIR, 'index.html'));
    } else {
      candidates.push(path.join(DIST_DIR, safeRel));
      candidates.push(path.join(FRONTEND_DIR, 'public', safeRel));
      if (!path.extname(safeRel)) {
        candidates.push(path.join(DIST_DIR, 'index.html'));
      }
    }

    let servedFile = null;
    for (const candidate of candidates) {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        servedFile = candidate;
        break;
      }
    }

    if (!servedFile && fs.existsSync(path.join(DIST_DIR, 'index.html')) && !path.extname(safeRel)) {
      servedFile = path.join(DIST_DIR, 'index.html');
    }

    if (servedFile) {
      const ext = path.extname(servedFile).toLowerCase();
      const mime = MIME_TYPES[ext] || 'application/octet-stream';
      const cacheControl = urlPath.startsWith('/data/')
        ? 'no-store'
        : urlPath.startsWith('/assets/')
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=300';
      res.writeHead(200, {
        'Content-Type': mime,
        'Cache-Control': cacheControl
      });
      return res.end(fs.readFileSync(servedFile));
    }
  } catch (staticErr) {
    console.warn('Static serve warning:', staticErr.message);
  }

  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(`${STORE_NAME} Telegram Bot is running!\n`);
});
healthServer.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.warn(`Port ${PORT} is busy, continuing bot polling without health-check HTTP listener.`);
  } else {
    console.warn('Health-check server warning:', err.message);
  }
});

const BOT_TOKEN = (process.env.TELEGRAM_BOT_TOKEN || process.env.BOT_TOKEN || '').trim();
const MINI_APP_URL = (process.env.MINI_APP_URL || process.env.RENDER_EXTERNAL_URL || '').trim();
if (!BOT_TOKEN) {
  console.warn('⚠️ TELEGRAM_BOT_TOKEN is not set. Serving web storefront only until TELEGRAM_BOT_TOKEN is configured.');
}
const TELEGRAM_API = BOT_TOKEN ? `https://api.telegram.org/bot${BOT_TOKEN}` : '';
const TELEGRAM_FILE_API = BOT_TOKEN ? `https://api.telegram.org/file/bot${BOT_TOKEN}` : '';

const USD_RATE = Number(process.env.USD_RATE || 12850);

// Store Categories (UstaShop hardware, tools & equipment)
const CATEGORIES = [
  {
    slug: 'elektr-asboblar',
    name: 'Elektr asboblar',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Zap',
    keywords: [
      'elektr asbob', 'drel', 'dril', 'shurupovert', 'shurupovyort', 'bolgarka', 'ushm',
      'perforator', 'otboynik', 'lobzik', 'frezer', 'rubanok', 'qurilish feni', 'mikser',
      'polirovka', 'shlifovka', 'gaykovert', 'gaikovert', 'sirkulyar', 'torcovka', 'akkumulyator',
      'burchakli silliqlash', 'drill', 'grinder'
    ]
  },
  {
    slug: 'generator-va-dvijoklar',
    name: 'Generator va Dvijoklar',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Activity',
    keywords: [
      'dvijok', 'dvijog', 'generator', 'elektrostansiya', 'benzinli generator', 'dizel generator',
      'stabilizator', 'invertor', 'motopompa', 'kva', 'ishlash quvvati', 'dvigatel'
    ]
  },
  {
    slug: 'payvand-va-kompressorlar',
    name: 'Payvand va Kompressorlar',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Flame',
    keywords: [
      'svarka', 'payvand', 'kemp', 'mig', 'mma', 'tig', 'elektrod', 'kompressor',
      'nasos', 'moyka', 'avtomoyka', 'karcher', 'resiver', 'pnevmo', 'vakuum', 'kraskopult'
    ]
  },
  {
    slug: 'qol-asboblari',
    name: 'Qo‘l asboblari',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Wrench',
    keywords: [
      'kalit', 'klyuch', 'otvyortka', 'otvertka', 'bolga', 'bolg‘a', 'kuvalda', 'ombur',
      'pasatij', 'ruletka', 'uroven', 'lazer', 'nabor', 'qisqich', 'tiski', 'arra'
    ]
  },
  {
    slug: 'boyoq-va-qurilish',
    name: 'Bo‘yoq va Qurilish',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Construction',
    keywords: [
      'boyoq', 'bo‘yoq', 'kraska', 'kist', 'valik', 'puliverizator', 'grunt', 'lak',
      'shpatel', 'kley', 'germetik', 'pena', 'samorez', 'dyubel', 'disk', 'sverlo', 'lenta'
    ]
  },
  {
    slug: 'boshqa',
    name: 'Ehtiyot qismlar va boshqa',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Layers',
    keywords: ['zapchast', 'ehtiyot', 'shlang', 'filtr', 'svecha']
  }
];

function normalizeApostrophes(text = '') {
  return String(text || '').replace(/[‘’ʻʼ`]/g, "'");
}

function stripLeadingDecorations(line = '') {
  return String(line || '')
    .replace(/^[\s\uFE0F\u200D•▪▫◦●○◆◇🔹🔸📌📍📢📣🔥⚡🛢🛢️💵💰💳🚚🚛✅✔☑❌📞☎☎️📲🛠🛠️⚙️🧰📦🏷➤➜➡👉➖—–=*#|]+/gu, '')
    .replace(/[\uFE0F\u200D✅✔☑]+$/gu, '')
    .trim();
}

function stripPhoneNumbers(text = '') {
  return String(text || '')
    .replace(/\+?998[\s\-()]*(?:\d[\s\-()]*){9}/g, ' ')
    .replace(/\b(?:33|50|55|71|77|88|90|91|93|94|95|97|98|99)[\s\-()]?\d{3}[\s\-()]?\d{2}[\s\-()]?\d{2}\b/g, ' ')
    .replace(/\b\d{9,12}\b/g, ' ');
}

function cleanProductLines(caption = '') {
  const normalized = normalizeApostrophes(caption);
  const rawLines = normalized.split(/\r?\n/);
  const cleaned = [];

  for (const rawLine of rawLines) {
    let line = stripPhoneNumbers(rawLine)
      .replace(/https?:\/\/\S+/gi, ' ')
      .replace(/\bt\.me\/\S+/gi, ' ')
      .replace(/@[a-zA-Z0-9_]{3,}/g, ' ')
      .replace(/#[a-zA-Z0-9_а-яА-Яʻʼ']+/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();

    line = stripLeadingDecorations(line);
    if (!line) continue;

    // Strip contact, phone, delivery, channel promo boilerplate lines
    const check = line.toLowerCase();
    const isBoilerplate =
      /^(?:tel|telefon|nomer|raqam|muroj[aa]+t\s*(?:uchun)?|aloqa(?:\s*(?:markazi|uchun))?|bog'?lanish|call\s*cent(?:er|r)|operator|admin|menejer|dostavka|yetkazib\s*berish(?:\s*xizmati)?|manzil|orientir|ish\s*vaqti|buyurtma(?:\s*berish|\s*uchun)?|zakaz(?:\s*uchun)?|kanalimiz|obuna\s*bo'?ling|batafsil\s*ma'?lumot)\b/i.test(check) ||
      /\b(?:aloqa\s*markazi|muroj[aa]+t\s*uchun|yetkazib\s*berish\s*xizmati|telegram\s*kanal)\b/i.test(check);

    if (isBoilerplate) continue;

    // Drop lines left with only punctuation/symbols
    if (!/[a-zA-Z0-9а-яА-Я]/.test(line)) continue;

    cleaned.push(line);
  }

  return cleaned;
}

const KNOWN_HARDWARE_BRANDS = [
  'CLASSIC', 'MAKITA', 'BOSCH', 'DEWALT', 'TOTAL', 'INGCO', 'CROWN', 'EPA', 'STARK',
  'REDBO', 'URAGAN', 'POLVON', 'ALFA', 'RESANTA', 'KARCHER', 'HUTER', 'PATRIOT',
  'METABO', 'MILWAUKEE', 'STANLEY', 'ZUBR', 'INTERSKOL', 'STIHL', 'HUSQVARNA',
  'ALTECO', 'FIXTEC', 'TOLSEN', 'WORTEX', 'SHIMGE', 'LEO', 'PIT', 'YATO', 'FORCE',
  'HONITON', 'EMTOP', 'WADFOW', 'DELI', 'DONGLI', 'DNIPRO-M', 'HYUNDAI', 'HONDA',
  'SOLARIS', 'KRAUSE', 'RONIX', 'JASIC', 'EDON', 'FORTE', 'ELITECH', 'VITALS'
];

const GENERIC_NON_BRAND_WORDS = new Set([
  'DVIJOK', 'DVIJOG', 'GENERATOR', 'DREL', 'DRIL', 'BOLGARKA', 'PERFORATOR',
  'SHURUPOVERT', 'SHURUPOVYORT', 'SVARKA', 'KOMPRESSOR', 'NASOS', 'LOBZIK',
  'FREZER', 'ARRA', 'KALIT', 'NABOR', 'BOYOQ', 'KRASKA', 'NARXI', 'NOMI',
  'KUCHLANISHI', 'ISHLASH', 'QUVVATI', 'HAJMI', 'BAHO', 'PRICE', 'YANGI', 'NEW',
  'ELEKTR', 'QO', 'APPARAT', 'APPARATI', 'MOTOR', 'MOYKA'
]);

function detectBrand(text = '', title = '') {
  const combined = normalizeApostrophes(`${title}\n${text}`);
  const upper = combined.toUpperCase();
  for (const b of KNOWN_HARDWARE_BRANDS) {
    const escaped = b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`(?:^|[^A-Z0-9])${escaped}(?:$|[^A-Z0-9])`).test(upper)) {
      return b;
    }
  }

  // Look for brand word right before an alphanumeric model code (e.g. "CLASSIC CLM1550UZ")
  const modelPair = combined.match(/\b([A-Za-z][A-Za-z-]{2,15})\s+[A-Z0-9]{2,}[-\/]?\d{2,}[A-Z0-9-]*\b/);
  if (modelPair && !GENERIC_NON_BRAND_WORDS.has(modelPair[1].toUpperCase())) {
    return modelPair[1].toUpperCase();
  }

  for (const line of cleanProductLines(combined).slice(0, 3)) {
    const words = line.split(/\s+/);
    for (const w of words) {
      const cleanW = w.replace(/[^A-Za-z0-9-]/g, '');
      if (cleanW.length >= 3 && cleanW.length <= 16 && /^[A-Z][A-Za-z-]{2,}$/.test(cleanW)) {
        if (!GENERIC_NON_BRAND_WORDS.has(cleanW.toUpperCase())) {
          return cleanW;
        }
      }
    }
  }
  return STORE_NAME;
}

function detectCategory(title = '', text = '') {
  const titleLower = normalizeApostrophes(title).toLowerCase();
  const bodyLower = normalizeApostrophes(text).toLowerCase();

  let bestCat = null;
  let bestScore = 0;

  for (const cat of CATEGORIES) {
    let score = 0;
    for (const kw of cat.keywords) {
      const kwNorm = normalizeApostrophes(kw).toLowerCase();
      if (titleLower.includes(kwNorm)) {
        score += 10 + kwNorm.length;
      } else if (bodyLower.includes(kwNorm)) {
        score += 3 + Math.min(kwNorm.length, 8);
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCat = cat;
    }
  }

  return bestCat || CATEGORIES[CATEGORIES.length - 1];
}

function parsePriceFromLine(line = '') {
  const clean = normalizeApostrophes(line);

  // 1. Dollar price ($275, 275$, 275 USD)
  const dollarMatch =
    clean.match(/(?:\$)\s*(\d+(?:[.,]\d+)?)/i) ||
    clean.match(/(\d+(?:[.,]\d+)?)\s*(?:\$|usd|долл)/i);
  if (dollarMatch) {
    const num = parseFloat(dollarMatch[1].replace(',', '.'));
    if (num > 0) {
      const uzs = Math.round(num * USD_RATE);
      return {
        price: uzs,
        priceUSD: num,
        rawPriceLabel: `$${num} (${new Intl.NumberFormat('uz-UZ').format(uzs)} so'm)`,
        priceSubstr: dollarMatch[0]
      };
    }
  }

  // 2. UZS "mln" (5.3 mln)
  const mlnMatch = clean.match(/(\d+(?:[.,]\d+)?)\s*(?:mln|million|млн)\b/i);
  if (mlnMatch) {
    const num = parseFloat(mlnMatch[1].replace(',', '.'));
    if (num > 0) {
      const uzs = Math.round(num * 1000000);
      return {
        price: uzs,
        priceUSD: 0,
        rawPriceLabel: `${new Intl.NumberFormat('uz-UZ').format(uzs)} so'm`,
        priceSubstr: mlnMatch[0]
      };
    }
  }

  // 3. UZS currency formats ("5.300.000 so'm", "5 300 000so'm", "350 ming")
  const somMatch = clean.match(/(\d{1,3}(?:[\s.,]\d{3})+|\d{4,9})\s*(?:so['`]?m|som|sum|ming|uzs|сум|сўм)\b/i);
  if (somMatch) {
    let digits = somMatch[1].replace(/[^\d]/g, '');
    if (/ming/i.test(somMatch[0])) digits += '000';
    if (digits.length >= 4) {
      const uzs = parseInt(digits, 10);
      return {
        price: uzs,
        priceUSD: 0,
        rawPriceLabel: `${new Intl.NumberFormat('uz-UZ').format(uzs)} so'm`,
        priceSubstr: somMatch[0]
      };
    }
  }

  // 4. Explicitly labeled price without currency word ("Narxi: 5.300.000")
  if (/\b(?:narxi?|baho[si]?|price|цена)\b/i.test(clean)) {
    const labeledMatch = clean.match(/\b(?:narxi?|baho[si]?|price|цена)\s*[:=-]?\s*(\d{1,3}(?:[\s.,]\d{3})+|\d{4,9})/i);
    if (labeledMatch) {
      const digits = labeledMatch[1].replace(/[^\d]/g, '');
      const uzs = parseInt(digits, 10);
      if (uzs >= 1000) {
        return {
          price: uzs,
          priceUSD: 0,
          rawPriceLabel: `${new Intl.NumberFormat('uz-UZ').format(uzs)} so'm`,
          priceSubstr: labeledMatch[0]
        };
      }
    }
  }

  return null;
}

const SPEC_PREFIX_REGEX = /^(?:kuchlanish(?:i)?|quvvat(?:i)?|ishlash\s+quvvat(?:i)?|bak(?:\s+hajmi)?|bok(?:\s+hajmi)?|hajm(?:i)?|og'?irlig(?:i)?|vazn(?:i)?|tezlig(?:i)?|aylanish(?:\s+tezligi)?|oborot(?:i)?|bosim(?:i)?|diametr(?:i)?|o'?lcham(?:i)?|uzunlig(?:i)?|kenglig(?:i)?|balandlig(?:i)?|qalinlig(?:i)?|chuqurlig(?:i)?|harorat(?:i)?|batareya(?:si)?|akkumulyator(?:i)?|sig'?im(?:i)?|kafolat(?:i)?|rang(?:i)?|material(?:i)?|turi|dvigatel(?:i)?|motor(?:i)?|yoqilg'?i(?:\s+turi|\s+sarfi)?|moy(?:\s+hajmi)?|ishlab\s+chiqar(?:uvchi)?|davlat(?:i)?|tok(?:\s+kuchi)?|chastota(?:si)?|patron(?:i)?|disk(?:\s+diametri)?|kabel(?:\s+uzunligi)?|komplekt(?:atsiya)?|мощност|напряжен|объем|объём|вес|давлен|размер|емкост|ёмкост|гарант|страна|voltage|power|capacity|weight|tank|frequency)\b/i;

const UNIT_SUFFIX_REGEX = /\b\d+(?:[.,]\d+)?\s*(?:v|vt|w|kw|kvt|kva|kv|l|litr|ml|kg|gr|g|mm|sm|cm|m|bar|atm|ah|mah|ob\/min|rpm|hz|a|amp|gradus|°c)\b\.?$/i;

function capitalizeLabel(str = '') {
  const s = String(str || '').trim();
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function isSpecLine(line = '', index = 0) {
  if (/^(?:nomi|mahsulot|tovar|title|model)\s*[:=-]/i.test(line)) return false;
  if (/[:—]/.test(line) || /\s-\s/.test(line)) return true;
  if (SPEC_PREFIX_REGEX.test(line)) return true;
  if (index > 0 && UNIT_SUFFIX_REGEX.test(line)) return true;
  return false;
}

function parseSpecLine(line = '') {
  const cleaned = stripLeadingDecorations(line);
  if (!cleaned) return null;

  // Case 1: Key : Value / Key — Value / Key - Value
  const delimMatch = cleaned.match(/^([^:—\-]{2,45}?)\s*(?::|—|\s-\s)\s*(.+)$/);
  if (delimMatch) {
    return {
      label: capitalizeLabel(delimMatch[1]),
      value: delimMatch[2].trim()
    };
  }

  // Case 2: "Kuchlanishi 220V", "Ishlash quvvati 8 kva", "bok hajmi 28L"
  const numSplit = cleaned.match(/^(.+?)\s+([~><]?\d[\d.,/\-*xX]*\s*[a-zA-Zа-яА-Я'°%/]{1,12})$/);
  if (numSplit && numSplit[1].trim().length >= 2) {
    return {
      label: capitalizeLabel(numSplit[1]),
      value: numSplit[2].trim()
    };
  }

  // Case 3: Multi-word spec label + text value (e.g. "Yoqilg'i benzin")
  const knownTextMatch = cleaned.match(/^((?:ishlab\s+chiqaruvchi|yoqilg'?i(?:\s+turi)?|rang(?:i)?|material(?:i)?|turi|davlat(?:i)?|kafolat(?:i)?|dvigatel(?:i)?|komplekt(?:atsiya)?))\s+(.+)$/i);
  if (knownTextMatch) {
    return {
      label: capitalizeLabel(knownTextMatch[1]),
      value: knownTextMatch[2].trim()
    };
  }

  return null;
}

/**
 * Extracts price, clean title, and characteristics while stripping phone numbers and contact boilerplate
 */
function extractPriceAndTitle(caption = '') {
  const lines = cleanProductLines(caption);

  let price = 0;
  let priceUSD = 0;
  let rawPriceLabel = '';
  let priceSubstr = '';
  const nonPriceLines = [];

  for (const line of lines) {
    if (!price) {
      const found = parsePriceFromLine(line);
      if (found && found.price > 0) {
        price = found.price;
        priceUSD = found.priceUSD;
        rawPriceLabel = found.rawPriceLabel;
        priceSubstr = found.priceSubstr;

        // Keep remaining non-price product text if price was inline with the title
        const remainder = stripLeadingDecorations(
          line
            .replace(found.priceSubstr, ' ')
            .replace(/\b(?:narxi?|baho[si]?|price|цена)\b\s*[:=-]?/gi, ' ')
            .replace(/\s{2,}/g, ' ')
            .trim()
        );
        if (remainder && /[a-zA-Zа-яА-Я]/.test(remainder) && remainder.length >= 3) {
          nonPriceLines.push(remainder);
        }
        continue;
      }
    }
    nonPriceLines.push(line);
  }

  // Fallback standalone 5-8 digit UZS number when no currency keyword was present
  if (!price) {
    const cleanedRemaining = [];
    for (const line of nonPriceLines) {
      if (!price && !isSpecLine(line, 1)) {
        const matches = [...line.matchAll(/(?<![a-zA-Z*xX\d])(\d{5,8})(?![a-zA-Z*xX\d])/g)];
        let matchedThisLine = false;
        for (const m of matches) {
          const after = line.slice(m.index + m[0].length).trim().toLowerCase();
          if (/^(?:kg|кг|l|litr|л|w|vt|вт|kw|kva|kv|v|sm|mm|btu|mah|ah|ob|rpm|bar|atm)/i.test(after)) continue;
          const val = parseInt(m[1], 10);
          if (val >= 10000) {
            price = val;
            rawPriceLabel = `${new Intl.NumberFormat('uz-UZ').format(price)} so'm`;
            priceSubstr = m[0];
            matchedThisLine = true;
            const rem = line.replace(m[0], ' ').replace(/\s{2,}/g, ' ').trim();
            if (rem && /[a-zA-Zа-яА-Я]/.test(rem)) cleanedRemaining.push(rem);
            break;
          }
        }
        if (matchedThisLine) continue;
      }
      cleanedRemaining.push(line);
    }
    if (price) {
      nonPriceLines.length = 0;
      nonPriceLines.push(...cleanedRemaining);
    }
  }

  // Separate Title lines from Specification & Description lines
  let explicitTitle = '';
  const titleParts = [];
  const extractedSpecs = [];
  const descLines = [];

  for (let i = 0; i < nonPriceLines.length; i++) {
    const line = nonPriceLines[i];
    const explicitMatch = line.match(/^(?:nomi|mahsulot|tovar|title|model)\s*[:=-]\s*(.+)$/i);
    if (explicitMatch && !explicitTitle) {
      explicitTitle = explicitMatch[1].trim();
      continue;
    }

    const looksLikeSpec = isSpecLine(line, i);
    if (!explicitTitle && !looksLikeSpec && extractedSpecs.length === 0) {
      if (titleParts.length === 0) {
        titleParts.push(line);
        continue;
      }
      const firstLine = titleParts[0];
      if (
        titleParts.length === 1 &&
        (firstLine.length <= 24 || firstLine.split(/\s+/).length <= 2) &&
        line.length <= 42
      ) {
        titleParts.push(line);
        continue;
      }
    }

    if (looksLikeSpec) {
      const spec = parseSpecLine(line);
      if (spec) {
        extractedSpecs.push(spec);
        continue;
      }
    }

    descLines.push(line);
  }

  let title = explicitTitle || titleParts.join(' ').replace(/\s{2,}/g, ' ').trim();
  if (!title && nonPriceLines.length > 0) {
    title = nonPriceLines[0];
  }

  return {
    title,
    price,
    priceUSD,
    rawPriceLabel,
    priceSubstr,
    extractedSpecs,
    descLines,
    cleanedBody: nonPriceLines.join('\n')
  };
}

/**
 * Parser for Telegram captions (extracts clean title, price, specs, category, zero phones/boilerplate)
 */
function parseProductInfo(text = '') {
  const normalizedText = (text || '').trim();
  const {
    title: rawTitle,
    price,
    priceUSD,
    rawPriceLabel,
    extractedSpecs,
    descLines,
    cleanedBody
  } = extractPriceAndTitle(normalizedText);

  let title = rawTitle;
  const brand = detectBrand(cleanedBody || normalizedText, title);
  const category = detectCategory(title, cleanedBody || normalizedText);

  if (!title || title.length < 2) {
    title = `${brand !== STORE_NAME ? brand + ' ' : ''}${category.name}`;
  }

  // Extract explicit or alphanumeric model code SKU (e.g. CLM1550UZ)
  let sku = '';
  const skuMatch = normalizeApostrophes(normalizedText).match(/\b(?:kodi?|sku|artikul|kod|model)\s*[:=-]?\s*([a-zA-Z0-9_-]{3,20})\b/i);
  if (skuMatch) {
    sku = skuMatch[1];
  } else {
    const modelToken = title.match(/\b([A-Z]{2,}[-\/]?\d{2,}[A-Z0-9-]*|[A-Z0-9]{2,}-\d{2,}[A-Z0-9-]*)\b/);
    if (modelToken) sku = modelToken[1];
  }

  // Build clean specifications array: technical characteristics first, then Toifa/Brend/Holati
  const specifications = [];
  const seenLabels = new Set();
  for (const sp of extractedSpecs) {
    const key = sp.label.toLowerCase();
    if (!seenLabels.has(key) && sp.value) {
      seenLabels.add(key);
      specifications.push({ label: sp.label, value: sp.value });
    }
  }
  if (!seenLabels.has('toifa') && !seenLabels.has('kategoriya')) {
    specifications.push({ label: 'Toifa', value: category.name });
  }
  if (!seenLabels.has('brend')) {
    specifications.push({ label: 'Brend', value: brand });
  }
  if (!seenLabels.has('holati')) {
    specifications.push({ label: 'Holati', value: 'Yangi' });
  }

  // Clean description containing ONLY product title, specs & clean text (no phone numbers/contacts)
  const descParts = [title];
  if (extractedSpecs.length > 0) {
    descParts.push(extractedSpecs.map(s => `• ${s.label}: ${s.value}`).join('\n'));
  }
  if (descLines.length > 0) {
    descParts.push(descLines.join('\n'));
  }
  const description = descParts.join('\n\n').trim() || `${title} — ${STORE_NAME} katalogidagi mahsulot.`;

  return {
    title,
    price,
    priceUSD,
    rawPriceLabel,
    category,
    brand,
    description,
    specifications,
    sku,
    variants: []
  };
}

async function sendTelegram(method, data) {
  if (!BOT_TOKEN) return null;
  try {
    const res = await fetch(`${TELEGRAM_API}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (err) {
    console.error('Telegram API error:', err.message);
    return null;
  }
}

async function downloadTelegramPhoto(fileId, destFileName) {
  try {
    const fileRes = await fetch(`${TELEGRAM_API}/getFile?file_id=${fileId}`);
    const fileData = await fileRes.json();
    if (!fileData.ok || !fileData.result?.file_path) {
      console.error('Failed to get file path from Telegram:', fileData);
      return null;
    }

    const filePath = fileData.result.file_path;
    const downloadUrl = `${TELEGRAM_FILE_API}/${filePath}`;
    const localDest = path.join(UPLOADS_DIR, destFileName);

    const imageRes = await fetch(downloadUrl);
    const arrayBuffer = await imageRes.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    fs.writeFileSync(localDest, buffer);
    if (fs.existsSync(DIST_DIR)) {
      fs.mkdirSync(DIST_UPLOADS_DIR, { recursive: true });
      fs.writeFileSync(path.join(DIST_UPLOADS_DIR, destFileName), buffer);
    }
    console.log(`Saved photo to: ${localDest}`);
    return `/uploads/${destFileName}`;
  } catch (err) {
    console.error('Download photo error:', err.message);
    return null;
  }
}

async function fetchTelegramAvatarIfMissing(userId, cfgKey) {
  try {
    const cfg = loadBotConfig();
    const user = cfg.users?.[String(cfgKey)];
    if (!user || user.customAvatar || user.telegramAvatar) return;

    const photosRes = await sendTelegram('getUserProfilePhotos', {
      user_id: userId,
      limit: 1
    });
    const sizes = photosRes?.result?.photos?.[0];
    if (!Array.isArray(sizes) || sizes.length === 0) return;

    const largest = sizes[sizes.length - 1];
    const relPath = `avatars/tg_${userId}.jpg`;
    const fileRes = await fetch(`${TELEGRAM_API}/getFile?file_id=${largest.file_id}`);
    const fileData = await fileRes.json();
    if (!fileData.ok || !fileData.result?.file_path) return;

    const imgRes = await fetch(`${TELEGRAM_FILE_API}/${fileData.result.file_path}`);
    const buffer = Buffer.from(await imgRes.arrayBuffer());
    const savedUrl = saveAvatarBuffer(relPath, buffer);

    const latestCfg = loadBotConfig();
    if (latestCfg.users?.[String(cfgKey)]) {
      latestCfg.users[String(cfgKey)].telegramAvatar = savedUrl;
      if (!latestCfg.users[String(cfgKey)].customAvatar) {
        latestCfg.users[String(cfgKey)].avatar = savedUrl;
      }
      saveBotConfig(latestCfg);
    }
  } catch (_) {}
}

function loadMockProducts() {
  try {
    if (fs.existsSync(PUBLIC_DATA_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(PUBLIC_DATA_PATH, 'utf8'));
      if (Array.isArray(parsed)) return parsed;
    }
    const content = fs.readFileSync(MOCK_DATA_PATH, 'utf8');
    const pStart = content.indexOf('export const defaultProducts = [');
    if (pStart === -1) return [];

    const arrayStart = content.indexOf('[', pStart);
    let depth = 0;
    let arrayEnd = -1;
    for (let i = arrayStart; i < content.length; i++) {
      if (content[i] === '[') depth++;
      else if (content[i] === ']') {
        depth--;
        if (depth === 0) {
          arrayEnd = i + 1;
          break;
        }
      }
    }

    if (arrayEnd === -1) return [];
    return JSON.parse(content.slice(arrayStart, arrayEnd));
  } catch (err) {
    console.error('Failed to parse products:', err);
    return [];
  }
}

function writeMockProducts(products) {
  try {
    const formatted = JSON.stringify(products, null, 2);

    // 1. Live JSON for storefront (both public/ and dist/)
    fs.mkdirSync(path.dirname(PUBLIC_DATA_PATH), { recursive: true });
    fs.writeFileSync(PUBLIC_DATA_PATH, formatted, 'utf8');
    if (fs.existsSync(DIST_DIR)) {
      fs.mkdirSync(path.dirname(DIST_DATA_PATH), { recursive: true });
      fs.writeFileSync(DIST_DATA_PATH, formatted, 'utf8');
    }

    // 2. Fallback mockData.js
    const content = fs.readFileSync(MOCK_DATA_PATH, 'utf8');
    const pStart = content.indexOf('export const defaultProducts = [');
    const bStart = content.indexOf('export const defaultBanners = [');
    if (pStart !== -1 && bStart !== -1) {
      const updatedContent = content.slice(0, pStart + 'export const defaultProducts = '.length) +
        formatted + ';\n\n' + content.slice(bStart);
      fs.writeFileSync(MOCK_DATA_PATH, updatedContent, 'utf8');
    }

    console.log(`Updated live catalog & mockData.js with ${products.length} products.`);
    return true;
  } catch (err) {
    console.error('Failed to write products:', err);
    return false;
  }
}

async function syncProductToSupabase(product) {
  if (!supabase) return;
  try {
    const row = {
      id: product.id || product._id,
      title: product.title,
      slug: product.slug,
      sku: product.sku || '',
      price: product.price,
      old_price: product.oldPrice || product.old_price || 0,
      discount_percent: product.discountPercent || product.discount_percent || 0,
      category: product.category,
      category_slug: product.category_slug || product.categorySlug,
      subcategory: product.subcategory || '',
      brand: product.brand || STORE_NAME,
      stock: product.stock || 20,
      in_stock: true,
      rating: 5.0,
      reviews_count: 0,
      images: product.images || [],
      is_bestseller: true,
      is_new_arrival: true,
      is_weekly_deal: false,
      variants: product.variants || [],
      description: product.description || '',
      specifications: product.specifications || []
    };

    const { error } = await supabase.from('products').upsert(row, { onConflict: 'id' });
    if (error) {
      console.warn('Supabase bot upsert warning:', error.message);
    } else {
      console.log(`Synced product "${product.title}" to Supabase cloud!`);
    }
  } catch (err) {
    console.warn('Supabase sync exception:', err.message);
  }
}

function saveOrUpdateProduct(parsed, imagePaths = []) {
  const products = loadMockProducts();
  const newSku = (parsed.sku || '').trim().toLowerCase();

  let existingIndex = -1;
  if (newSku) {
    existingIndex = products.findIndex(p => (p.sku || '').trim().toLowerCase() === newSku);
  }

  const oldPrice = 0;
  const discountPercent = 0;

  if (existingIndex !== -1) {
    const existing = products[existingIndex];
    existing.title = parsed.title;
    existing.price = parsed.price;
    existing.oldPrice = oldPrice;
    existing.old_price = oldPrice;
    existing.discountPercent = discountPercent;
    existing.discount_percent = discountPercent;
    existing.category = parsed.category.name;
    existing.category_slug = parsed.category.slug;
    existing.categorySlug = parsed.category.slug;
    existing.department = parsed.category.department;
    existing.departmentName = parsed.category.departmentName;
    existing.description = parsed.description;
    existing.brand = parsed.brand;
    existing.specifications = parsed.specifications || [];
    if (parsed.sku) existing.sku = parsed.sku;
    if (imagePaths && imagePaths.length > 0) {
      existing.images = imagePaths;
    }
    existing.updated_at = new Date().toISOString();

    writeMockProducts(products);
    return { isUpdate: true, product: existing };
  } else {
    const slug = (parsed.title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'product') + '-' + Date.now().toString().slice(-4);

    const newProduct = {
      _id: `prod_${slug}`,
      id: `prod_${slug}`,
      title: parsed.title,
      slug: slug,
      sku: parsed.sku || `PRD-${Date.now().toString().slice(-6)}`,
      price: parsed.price,
      oldPrice: oldPrice,
      old_price: oldPrice,
      discountPercent: discountPercent,
      discount_percent: discountPercent,
      category: parsed.category.name,
      category_slug: parsed.category.slug,
      categorySlug: parsed.category.slug,
      department: parsed.category.department || 'katalog',
      departmentName: parsed.category.departmentName || 'Katalog',
      subcategory: '',
      brand: parsed.brand,
      stock: 25,
      inStock: true,
      in_stock: true,
      rating: 5.0,
      reviews_count: 0,
      images: imagePaths.length > 0 ? imagePaths : [],
      is_bestseller: true,
      is_new_arrival: true,
      is_weekly_deal: false,
      variantLabel: '',
      variants: [],
      description: parsed.description,
      specifications: parsed.specifications,
      created_at: new Date().toISOString()
    };

    products.unshift(newProduct);
    writeMockProducts(products);
    return { isUpdate: false, product: newProduct };
  }
}

// Media Group Buffer
const mediaGroupBuffer = new Map();
const userSinglePhotoBuffer = new Map();

async function processMediaGroup(key, groupData) {
  const { chatId, photos, caption, silent = false } = groupData;
  mediaGroupBuffer.delete(key);
  userSinglePhotoBuffer.delete(key);

  if (!caption || !caption.trim()) {
    if (!silent) {
      await sendTelegram('sendMessage', {
        chat_id: chatId,
        parse_mode: 'HTML',
        text: `❌ <b>Rasm tagida matn topilmadi!</b>\n\nIltimos, rasm bilan birga mahsulot nomi, xarakteristikasi va narxini yozing.\n\n<i>Namuna:</i>\n<code>DVIJOK CLASSIC CLM1550UZ\nKuchlanishi 220V\nIshlash quvvati 8 kva\nNarxi 5.300.000 so'm</code>`
      });
    }
    return;
  }

  const priceCheck = extractPriceAndTitle(caption);
  if (!priceCheck || priceCheck.price <= 0) {
    if (!silent) {
      await sendTelegram('sendMessage', {
        chat_id: chatId,
        parse_mode: 'HTML',
        text: `⚠️ <b>Mahsulot narxi topilmadi!</b>\n\nIltimos, matn ichiga narxni kiriting (masalan: <code>Narxi 5.300.000 so'm</code> yoki <code>250$</code>).`
      });
    }
    return;
  }

  console.log(`Processing media group with ${photos.length} photos...`);

  if (!silent) {
    await sendTelegram('sendMessage', {
      chat_id: chatId,
      text: `⏳ Mahsulot qabul qilinmoqda (${photos.length} ta rasm)... Toifa, nomi, narx va xarakteristikalari ajratilmoqda...`
    });
  }

  const baseSlug = 'prod-' + Date.now().toString().slice(-6);
  const downloadedImages = [];
  for (let i = 0; i < photos.length; i++) {
    const photo = photos[i];
    const fileName = `${baseSlug}_${i + 1}.jpg`;
    const imagePath = await downloadTelegramPhoto(photo.file_id, fileName);
    if (imagePath) downloadedImages.push(imagePath);
  }

  if (downloadedImages.length === 0) {
    if (!silent) {
      await sendTelegram('sendMessage', {
        chat_id: chatId,
        text: `❌ Rasmlarni yuklab olishda xatolik yuz berdi. Iltimos qaytadan yuboring.`
      });
    }
    return;
  }

  const parsed = parseProductInfo(caption);
  const { isUpdate, product } = saveOrUpdateProduct(parsed, downloadedImages);
  await syncProductToSupabase(product);

  if (silent) return;

  const formattedPrice = new Intl.NumberFormat('uz-UZ').format(product.price);
  const priceLine = parsed.priceUSD > 0
    ? `$${parsed.priceUSD} (${formattedPrice} so‘m)`
    : `${formattedPrice} so‘m`;

  const techSpecs = (product.specifications || []).filter(
    s => !['Toifa', 'Brend', 'Holati'].includes(s.label)
  );
  const specsBlock = techSpecs.length > 0
    ? `\n📋 <b>Xarakteristikalari:</b>\n` +
      techSpecs.slice(0, 8).map(s => `• ${s.label}: <b>${s.value}</b>`).join('\n') +
      `\n`
    : '';

  const statusTitle = isUpdate
    ? `🔄 <b>Mavjud mahsulot yangilandi!</b>`
    : `✅ <b>Mahsulot ${STORE_NAME} saytiga joylandi!</b>`;

  const msgPayload = {
    chat_id: chatId,
    parse_mode: 'HTML',
    text: `${statusTitle}\n\n` +
          `📦 <b>Nomi:</b> ${product.title}\n` +
          `💰 <b>Narxi:</b> ${priceLine}\n` +
          `📂 <b>Kategoriya:</b> ${product.category}\n` +
          `🏷 <b>Brend:</b> ${product.brand}\n` +
          `🖼 <b>Rasmlar:</b> ${downloadedImages.length} ta\n` +
          specsBlock +
          `\n🌐 Saytda yangilab ko‘rishingiz mumkin!`
  };

  if (MINI_APP_URL.startsWith('https://')) {
    msgPayload.reply_markup = {
      inline_keyboard: [[
        { text: '🚀 Saytda / Mini App-da ko‘rish', web_app: { url: MINI_APP_URL } }
      ]]
    };
  }

  await sendTelegram('sendMessage', msgPayload);
}

// Bot polling loop
let lastUpdateId = 0;

async function pollUpdates() {
  if (!BOT_TOKEN) return;
  try {
    const res = await fetch(`${TELEGRAM_API}/getUpdates?offset=${lastUpdateId + 1}&timeout=25`, {
      signal: AbortSignal.timeout(35000)
    });
    const data = await res.json();

    if (data.ok && Array.isArray(data.result)) {
      for (const update of data.result) {
        lastUpdateId = Math.max(lastUpdateId, update.update_id);
        await handleUpdate(update);
      }
    } else if (data.error_code === 409) {
      console.warn('⚠️ Telegram polling conflict (409): boshqa nusxa ham shu token bilan ishlamoqda.');
      await new Promise(r => setTimeout(r, 5000));
    }
  } catch (err) {
    console.error('Polling error:', err.message);
    await new Promise(r => setTimeout(r, 3000));
  }

  setImmediate(pollUpdates);
}

async function checkChannelMembership(userId) {
  if (!REQUIRED_CHANNEL) return { ok: true, verified: true, status: 'not_required' };
  const res = await sendTelegram('getChatMember', {
    chat_id: REQUIRED_CHANNEL,
    user_id: userId
  });
  if (!res) return { ok: false, reason: 'network_error' };
  if (res.ok && res.result) {
    const status = res.result.status;
    if (['member', 'administrator', 'creator', 'restricted'].includes(status)) {
      return { ok: true, verified: true, status };
    }
    return { ok: false, verified: true, reason: 'not_member', status };
  }
  if (String(res.description || '').toLowerCase().includes('inaccessible')) {
    const botHandle = process.env.BOT_USERNAME || 'Bot';
    console.warn(`⚠️ Channel check blocked: ${botHandle} must be Admin in ${REQUIRED_CHANNEL}.`);
    return { ok: false, verified: false, reason: 'bot_not_admin' };
  }
  return { ok: false, verified: false, reason: res.description || 'unknown' };
}

async function sendChannelJoinPrompt(chatId) {
  if (!REQUIRED_CHANNEL_URL) return;
  await sendTelegram('sendMessage', {
    chat_id: chatId,
    parse_mode: 'HTML',
    text: `👋 <b>Assalomu alaykum!</b>\n\n<b>${STORE_NAME}</b> online do‘konimizga xush kelibsiz!\n\nDo‘konni ochish uchun avval kanalimizga qo‘shiling:\n👉 ${REQUIRED_CHANNEL_URL}\n\nSo‘ng pastdagi <b>«✅ Qo‘shildim»</b> tugmasini bosing:`,
    reply_markup: {
      inline_keyboard: [
        [{ text: '📢 Kanalga qo‘shilish', url: REQUIRED_CHANNEL_URL }],
        [{ text: '✅ Qo‘shildim', callback_data: 'check_channel_sub' }]
      ]
    }
  });
}

async function sendStoreReadyMessage(chatId, userProfile = {}) {
  const fullName = [userProfile.firstName, userProfile.lastName].filter(Boolean).join(' ');
  const greeting = fullName ? `<b>${fullName}</b>, xush kelibsiz!` : `<b>Xush kelibsiz!</b>`;
  const userAppUrl = getMiniAppUrlForUser(chatId);

  if (userAppUrl) {
    await sendTelegram('setChatMenuButton', {
      chat_id: chatId,
      menu_button: { type: 'web_app', text: '🛍 Do‘konni ochish', web_app: { url: userAppUrl } }
    });
    await sendTelegram('sendMessage', {
      chat_id: chatId,
      parse_mode: 'HTML',
      text: `✅ ${greeting}\n\nEndi pastdagi tugma orqali <b>${STORE_NAME}</b> online do‘konini ochishingiz mumkin:`,
      reply_markup: {
        inline_keyboard: [[
          { text: '🛍 Online do‘konni ochish', web_app: { url: userAppUrl } }
        ]]
      }
    });
  } else {
    await sendTelegram('sendMessage', {
      chat_id: chatId,
      parse_mode: 'HTML',
      text: `✅ ${greeting}\n\n(Mini App ochilishi uchun <code>MINI_APP_URL</code> sozlanishi kerak.)`
    });
  }
}

async function handleUpdate(update) {
  const cfg = loadBotConfig();
  if (!cfg.users) cfg.users = {};

  // Handle inline callback queries ("✅ Qo‘shildim" opens Mini App immediately without strict check)
  if (update.callback_query) {
    const cq = update.callback_query;
    const chatId = cq.message?.chat?.id || cq.from.id;
    const userId = cq.from.id;
    const key = String(chatId);

    if (cq.data === 'check_channel_sub') {
      const existing = cfg.users[key] || { chatId, userId };
      const profile = {
        ...existing,
        chatId,
        userId,
        firstName: existing.firstName || cq.from?.first_name || 'Mijoz',
        lastName: existing.lastName || cq.from?.last_name || '',
        username: cq.from?.username || existing.username || '',
        subscribed: true,
        step: 'completed',
        registeredAt: existing.registeredAt || new Date().toISOString()
      };
      cfg.users[key] = profile;
      saveBotConfig(cfg);
      fetchTelegramAvatarIfMissing(userId, key).catch(() => {});

      await sendTelegram('answerCallbackQuery', {
        callback_query_id: cq.id,
        text: '✅ Do‘kon ochildi!'
      });

      const userAppUrl = getMiniAppUrlForUser(chatId);
      if (userAppUrl) {
        await sendTelegram('setChatMenuButton', {
          chat_id: chatId,
          menu_button: { type: 'web_app', text: '🛍 Do‘konni ochish', web_app: { url: userAppUrl } }
        });

        let edited = false;
        if (cq.message?.message_id) {
          const editRes = await sendTelegram('editMessageText', {
            chat_id: chatId,
            message_id: cq.message.message_id,
            parse_mode: 'HTML',
            text: `✅ <b>Rahmat!</b> Endi pastdagi tugmani bosib <b>${STORE_NAME}</b> online do‘konini ochishingiz mumkin:`,
            reply_markup: {
              inline_keyboard: [[
                { text: '🛍 Online do‘konni ochish', web_app: { url: userAppUrl } }
              ]]
            }
          });
          edited = Boolean(editRes?.ok);
        }

        if (!edited) {
          await sendStoreReadyMessage(chatId, profile);
        }
      } else {
        await sendStoreReadyMessage(chatId, profile);
      }
    }
    return;
  }

  const msg = update.message || update.channel_post;
  if (!msg) return;
  const isChannelPost = Boolean(update.channel_post && !update.message);

  const chatId = msg.chat.id;
  const userId = msg.from?.id || chatId;
  const key = String(chatId);
  const rawText = (msg.text || '').trim();
  const caption = (msg.caption || '').trim();
  console.log(`[BOT] Update from ${chatId}${isChannelPost ? ' (channel)' : ''}: ${rawText || caption || (msg.contact ? '[contact]' : '[media]')}`);

  // 1. /clear command (preserves avatars folder)
  if (!isChannelPost && (rawText === '/clear' || rawText === '/delete_all' || rawText === '/tozala')) {
    writeMockProducts([]);
    for (const dir of [UPLOADS_DIR, DIST_UPLOADS_DIR]) {
      if (fs.existsSync(dir)) {
        for (const f of fs.readdirSync(dir)) {
          if (f === 'avatars' || f.startsWith('avatar_')) continue;
          const full = path.join(dir, f);
          try {
            if (fs.statSync(full).isFile()) fs.unlinkSync(full);
          } catch (_) {}
        }
      }
    }
    if (supabase) {
      try {
        await supabase.from('products').delete().neq('id', '___non_existent___');
      } catch (_) {}
    }

    await sendTelegram('sendMessage', {
      chat_id: chatId,
      parse_mode: 'HTML',
      text: `🗑 <b>Barcha mahsulotlar to‘liq o‘chirildi!</b>\n\nEndi yangi mahsulotlaringizni rasm va narxi bilan yuborishingiz mumkin.`
    });
    return;
  }

  // 1b. /orders or /profil command -> send user's orders & notification status + link to Profile
  if (rawText === '/orders' || rawText === '/buyurtmalar' || rawText === '/profil') {
    const profile = cfg.users[key];
    const allOrders = readJsonArray(BOT_ORDERS_PATH);
    const shortPhone = normalizeShortPhone(profile?.phone);
    const myOrders = allOrders.filter(
      (o) =>
        (o.chatId && String(o.chatId) === key) ||
        (shortPhone && normalizeShortPhone(o.customerDetails?.phone || o.customer_phone) === shortPhone)
    );

    let summaryText = `👤 <b>Sizning ${STORE_NAME} profilingiz</b>\n\n`;
    if (myOrders.length > 0) {
      summaryText += `📦 <b>Buyurtmalar soni:</b> ${myOrders.length} ta\n\n`;
      for (const o of myOrders.slice(0, 5)) {
        const meta = ORDER_STATUS_META[o.orderStatus || o.order_status || 'new'] || ORDER_STATUS_META.new;
        const totalFmt = new Intl.NumberFormat('ru-RU').format(Number(o.totalAmount || o.total_amount || 0));
        summaryText += `${meta.emoji} <code>${o.orderNumber}</code> — <b>${meta.label}</b> (${totalFmt} so‘m)\n`;
      }
    } else {
      summaryText += `Hozircha buyurtmalar mavjud emas. Buyurtma berganingizda barcha holat eslatmalari shu yerda ko‘rinadi.`;
    }
    await sendOrderTelegramAlert(chatId, summaryText);
    return;
  }

  // 2. Allow product photo/image-document upload (handles single photo AND multi-photo albums where only 1 photo carries caption!)
  const incomingImage =
    (msg.photo && msg.photo.length > 0 && msg.photo[msg.photo.length - 1]) ||
    (msg.document && /^image\//i.test(msg.document.mime_type || '') ? msg.document : null);

  if (incomingImage) {
    const mediaGroupId = msg.media_group_id;
    if (mediaGroupId) {
      if (mediaGroupBuffer.has(mediaGroupId)) {
        const group = mediaGroupBuffer.get(mediaGroupId);
        group.photos.push(incomingImage);
        if (caption) group.caption = caption;
        clearTimeout(group.timer);
        group.timer = setTimeout(() => processMediaGroup(mediaGroupId, group), 1800);
      } else {
        const group = {
          chatId,
          photos: [incomingImage],
          caption,
          silent: isChannelPost,
          timer: null
        };
        group.timer = setTimeout(() => processMediaGroup(mediaGroupId, group), 1800);
        mediaGroupBuffer.set(mediaGroupId, group);
      }
      return;
    }

    const userKey = `user_${chatId}`;
    if (userSinglePhotoBuffer.has(userKey)) {
      const buffer = userSinglePhotoBuffer.get(userKey);
      if (caption && buffer.caption) {
        clearTimeout(buffer.timer);
        processMediaGroup(userKey, buffer);
        const newGroup = {
          chatId,
          photos: [incomingImage],
          caption,
          silent: isChannelPost,
          timer: null
        };
        newGroup.timer = setTimeout(() => processMediaGroup(userKey, newGroup), 1500);
        userSinglePhotoBuffer.set(userKey, newGroup);
        return;
      }

      buffer.photos.push(incomingImage);
      if (caption && !buffer.caption) buffer.caption = caption;
      clearTimeout(buffer.timer);
      buffer.timer = setTimeout(() => processMediaGroup(userKey, buffer), 1500);
      return;
    }

    // Wait briefly even on uncaptioned single photo in case consecutive forwarded photos follow within 1.5s
    const singleGroup = {
      chatId,
      photos: [incomingImage],
      caption,
      silent: isChannelPost,
      timer: null
    };
    singleGroup.timer = setTimeout(() => processMediaGroup(userKey, singleGroup), 1500);
    userSinglePhotoBuffer.set(userKey, singleGroup);
    return;
  } else if (isChannelPost) {
    return;
  } else {
    // 3. Simple /start -> optional channel join or instant store access
    if (rawText.startsWith('/start') || rawText === '/register') {
      const existing = cfg.users[key] || {};
      const requireChannel = Boolean(REQUIRED_CHANNEL && REQUIRED_CHANNEL_URL);
      await sendTelegram('setChatMenuButton', {
        chat_id: chatId,
        menu_button: { type: 'commands' }
      });
      const profile = {
        ...existing,
        chatId,
        userId,
        firstName: existing.firstName || msg.from?.first_name || 'Mijoz',
        lastName: existing.lastName || msg.from?.last_name || '',
        username: msg.from?.username || existing.username || '',
        phone: existing.phone || '',
        step: requireChannel ? 'awaiting_channel' : 'completed',
        subscribed: requireChannel ? Boolean(existing.subscribed) : true,
        registeredAt: existing.registeredAt || new Date().toISOString()
      };
      cfg.users[key] = profile;
      saveBotConfig(cfg);
      fetchTelegramAvatarIfMissing(userId, key).catch(() => {});

      await sendTelegram('sendMessage', {
        chat_id: chatId,
        parse_mode: 'HTML',
        text: `👋 <b>Assalomu alaykum! ${STORE_NAME} mahsulot botiga xush kelibsiz!</b>\n\n` +
              `📦 Mahsulot qo‘shish uchun menga rasm (yoki bir nechta rasmli albom) ostiga nomi, xarakteristikasi va narxini yozib yuboring yoki kanalingizdan postni <b>Forward</b> qiling.\n\n` +
              `✨ Bot telefon raqamlar va «Murojat uchun / Aloqa markazi» kabi ortiqcha yozuvlarni avtomatik tozalab, saytga faqat <b>nomi, narxi, kategoriyasi, xarakteristikasi va rasmlarini</b> joylaydi.`
      });
      if (requireChannel) {
        await sendChannelJoinPrompt(chatId);
      } else if (getMiniAppUrlForUser(chatId)) {
        await sendStoreReadyMessage(chatId, profile);
      }
      return;
    }

    const userState = cfg.users[key];
    if (!userState || userState.step !== 'completed') {
      if (REQUIRED_CHANNEL && REQUIRED_CHANNEL_URL) {
        await sendChannelJoinPrompt(chatId);
      } else {
        await sendStoreReadyMessage(chatId, userState || {});
      }
      return;
    }

    // Completed user sent plain text (e.g. /help or text)
    if (rawText.startsWith('/help') || userState.step === 'completed') {
      await sendTelegram('sendMessage', {
        chat_id: chatId,
        parse_mode: 'HTML',
        text: `📸 <b>Mahsulot qo‘shish:</b> rasm bilan birga nomi, xarakteristikasi va narxini yuboring.\n🧹 <b>Barchasini o‘chirish:</b> <code>/clear</code>`
      });
      return;
    }
  }
}

// Start polling and HTTP listener only when executed directly
if (require.main === module) {
  console.log('====================================================');
  console.log(`🤖 ${STORE_NAME} TELEGRAM BOT & MINI APP LAUNCHER RUNNING`);
  console.log(`Bot username: ${process.env.BOT_USERNAME || '(not configured)'}`);
  console.log('====================================================');

  healthServer.listen(PORT, '0.0.0.0', () => {
    console.log(`${STORE_NAME} Web & Bot server listening on port ${PORT}`);
  });

  const existingOrders = readJsonArray(BOT_ORDERS_PATH);
  writeDualDataJson(BOT_ORDERS_PATH, PUBLIC_ORDERS_PATH, DIST_ORDERS_PATH, existingOrders);
  const existingNotifs = readJsonArray(BOT_NOTIFICATIONS_PATH);
  writeDualDataJson(BOT_NOTIFICATIONS_PATH, PUBLIC_NOTIFICATIONS_PATH, DIST_NOTIFICATIONS_PATH, existingNotifs);

  if (!BOT_TOKEN) {
    syncCustomersToJson(loadBotConfig());
  } else {
    sendTelegram('getMe').then((me) => {
      if (me?.ok && me.result?.username) {
        console.log(`✅ Connected Telegram Bot: @${me.result.username} (id: ${me.result.id})`);
      } else {
        console.warn('⚠️ Telegram getMe response:', JSON.stringify(me));
      }
    }).catch(() => {});

    sendTelegram('setMyCommands', {
      commands: [
        { command: 'start', description: 'Botni boshlash va yo‘riqnoma' },
        { command: 'orders', description: 'Buyurtmalar holati' },
        { command: 'clear', description: 'Barcha mahsulotlarni tozalash' }
      ]
    }).catch(() => {});

    // Keep global menu button as commands until user completes /start onboarding
    sendTelegram('setChatMenuButton', {
      menu_button: { type: 'commands' }
    }).then((r) => console.log('Global Menu Button reset for onboarding:', r?.ok ? 'OK' : JSON.stringify(r)));

    if (MINI_APP_URL.startsWith('https://')) {
      console.log(`Mini App URL: ${MINI_APP_URL}`);
      const cfg = loadBotConfig();
      syncCustomersToJson(cfg);
      for (const [cid, u] of Object.entries(cfg.users || {})) {
        if (u && u.step === 'completed') {
          const userUrl = getMiniAppUrlForUser(cid);
          sendTelegram('setChatMenuButton', {
            chat_id: Number(cid) || cid,
            menu_button: { type: 'web_app', text: '🛍 Do‘konni ochish', web_app: { url: userUrl } }
          }).catch(() => {});
          fetchTelegramAvatarIfMissing(Number(cid) || cid, cid).catch(() => {});
        }
      }
    } else {
      syncCustomersToJson(loadBotConfig());
    }

    const isRender = Boolean(process.env.RENDER || process.env.RENDER_EXTERNAL_URL);
    if (isRender && MINI_APP_URL.startsWith('https://')) {
      const webhookUrl = `${MINI_APP_URL.replace(/\/+$/, '')}/bot-api/telegram-webhook`;
      sendTelegram('setWebhook', { url: webhookUrl, drop_pending_updates: false })
        .then((wh) => {
          if (wh?.ok) {
            console.log(`Telegram Webhook active: ${webhookUrl}`);
          } else {
            console.warn('Webhook setup failed, falling back to polling:', JSON.stringify(wh));
            pollUpdates();
          }
        })
        .catch(() => pollUpdates());
    } else {
      sendTelegram('deleteWebhook', { drop_pending_updates: false })
        .finally(() => pollUpdates());
    }
  }
}

module.exports = { parseProductInfo, extractPriceAndTitle, detectCategory, detectBrand, cleanProductLines };
