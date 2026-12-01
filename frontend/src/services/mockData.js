/**
 * Mock Data & Local Storage Helpers for UstaShop
 * Clean initial state: 0 preloaded products; populated via Admin panel or Telegram bot.
 */

export const defaultCategories = [
  {
    _id: 'cat_elektr_asboblar',
    id: 'cat_elektr_asboblar',
    name: 'Elektr asboblar',
    slug: 'elektr-asboblar',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Zap',
    description: 'Drel, shurupovyort, bolgarka, perforator va elektr uskunalar',
    image: '',
    order: 1,
    active: true
  },
  {
    _id: 'cat_generator_va_dvijoklar',
    id: 'cat_generator_va_dvijoklar',
    name: 'Generator va Dvijoklar',
    slug: 'generator-va-dvijoklar',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Activity',
    description: 'Benzin va dizel generatorlar, dvijoklar va stabilizatorlar',
    image: '',
    order: 2,
    active: true
  },
  {
    _id: 'cat_payvand_va_kompressorlar',
    id: 'cat_payvand_va_kompressorlar',
    name: 'Payvand va Kompressorlar',
    slug: 'payvand-va-kompressorlar',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Flame',
    description: 'Svarka apparatlari, kompressorlar, nasos va moykalar',
    image: '',
    order: 3,
    active: true
  },
  {
    _id: 'cat_qol_asboblari',
    id: 'cat_qol_asboblari',
    name: 'Qo‘l asboblari',
    slug: 'qol-asboblari',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Wrench',
    description: 'Kalitlar to‘plami, otvyortka, bolg‘a, ombur va o‘lchov asboblari',
    image: '',
    order: 4,
    active: true
  },
  {
    _id: 'cat_boyoq_va_qurilish',
    id: 'cat_boyoq_va_qurilish',
    name: 'Bo‘yoq va Qurilish',
    slug: 'boyoq-va-qurilish',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Construction',
    description: 'Bo‘yoqlar, cho‘tkalar, valiklar va pardozlash jihozlari',
    image: '',
    order: 5,
    active: true
  },
  {
    _id: 'cat_boshqa',
    id: 'cat_boshqa',
    name: 'Ehtiyot qismlar va boshqa',
    slug: 'boshqa',
    department: 'katalog',
    departmentName: 'Katalog',
    icon: 'Layers',
    description: 'Sarf materiallari, mahkamlagichlar va qo‘shimcha jihozlar',
    image: '',
    order: 6,
    active: true
  }
];

export const defaultProducts = [
  {
    "_id": "prod_lepse-benzopila-2484",
    "id": "prod_lepse-benzopila-2484",
    "title": "LEPSE Benzopila",
    "slug": "lepse-benzopila-2484",
    "sku": "PRD-492484",
    "price": 380000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "LEPSE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-304503_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "LEPSE Benzopila\n\n• Motor: 52cc\n\nSep 32 talik\nShina 32talik\nSvicha kuluch\nEgov\nShestigranniy kuluch\nOtverka\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Motor",
        "value": "52cc"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "LEPSE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:18:12.484Z"
  },
  {
    "_id": "prod_balgarka-biyoti-byt-ag2301-6916",
    "id": "prod_balgarka-biyoti-byt-ag2301-6916",
    "title": "Balgarka Biyoti BYT-AG2301",
    "slug": "balgarka-biyoti-byt-ag2301-6916",
    "sku": "AG2301",
    "price": 680000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Balgarka",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300111_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Balgarka Biyoti BYT-AG2301\n\n• Quvvat: 2600w\n• Oborot: 8500r/min\n• 📀Disk Diametr: 230mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "2600w"
      },
      {
        "label": "Oborot",
        "value": "8500r/min"
      },
      {
        "label": "📀Disk Diametr",
        "value": "230mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "Balgarka"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:16:06.916Z"
  },
  {
    "_id": "prod_shurpavyort-7551",
    "id": "prod_shurpavyort-7551",
    "title": "Shurpavyort",
    "slug": "shurpavyort-7551",
    "sku": "PRD-337551",
    "price": 360000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306518_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort\n\n• Usta x02: 13mm\n• Oborot: 1150r/min\n• Patron: 13mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Usta x02",
        "value": "13mm"
      },
      {
        "label": "Oborot",
        "value": "1150r/min"
      },
      {
        "label": "Patron",
        "value": "13mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:37.551Z"
  },
  {
    "_id": "prod_nasos-alfagrand-1100f-6663",
    "id": "prod_nasos-alfagrand-1100f-6663",
    "title": "NASOS 💦 Alfagrand 1100f",
    "slug": "nasos-alfagrand-1100f-6663",
    "sku": "PRD-326663",
    "price": 1300000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Alfagrand",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306903_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦 Alfagrand 1100f\n\n• Oborot: 2860r/min\n\n💧Suhoy Zashita\n1 yil kafolat\n100%MIS abmotka\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "2860r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Alfagrand"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:26.663Z"
  },
  {
    "_id": "prod_perfarator-makita-2-26-4239",
    "id": "prod_perfarator-makita-2-26-4239",
    "title": "PERFARATOR MAKITA 2-26",
    "slug": "perfarator-makita-2-26-4239",
    "sku": "PRD-324239",
    "price": 300000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "MAKITA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307097_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "PERFARATOR MAKITA 2-26\n\n• Oborot: 870r/min\n• Patron: 26mm\n\n1300W\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "870r/min"
      },
      {
        "label": "Patron",
        "value": "26mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "MAKITA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:24.239Z"
  },
  {
    "_id": "prod_nasos-4142",
    "id": "prod_nasos-4142",
    "title": "NASOS",
    "slug": "nasos-4142",
    "sku": "PRD-324142",
    "price": 450000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "RAMOS",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-321286_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS\n\n• RAMOS: 370W\n• Oborot: 3000r/min\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "RAMOS",
        "value": "370W"
      },
      {
        "label": "Oborot",
        "value": "3000r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "RAMOS"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:24.142Z"
  },
  {
    "_id": "prod_shurpavyort-lfine-4013",
    "id": "prod_shurpavyort-lfine-4013",
    "title": "Shurpavyort LFINE",
    "slug": "shurpavyort-lfine-4013",
    "sku": "PRD-324013",
    "price": 280000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306722_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort LFINE\n\n• Oborot: 550-1550r/min\n• Patron: 13mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "550-1550r/min"
      },
      {
        "label": "Patron",
        "value": "13mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:24.013Z"
  },
  {
    "_id": "prod_nasos-akvex-370f-3882",
    "id": "prod_nasos-akvex-370f-3882",
    "title": "NASOS 💦 Akvex 370f",
    "slug": "nasos-akvex-370f-3882",
    "sku": "PRD-323882",
    "price": 480000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Akvex",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307142_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦 Akvex 370f\n\n• Oborot: 2860r/min\n\n💧Suhoy Zashita\n1 yil kafolat\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "2860r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Akvex"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:23.882Z"
  },
  {
    "_id": "prod_dvijok-classic-clm1550uz-3747",
    "id": "prod_dvijok-classic-clm1550uz-3747",
    "title": "DVIJOK CLASSIC CLM1550UZ",
    "slug": "dvijok-classic-clm1550uz-3747",
    "sku": "CLM1550UZ",
    "price": 5300000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Generator va Dvijoklar",
    "category_slug": "generator-va-dvijoklar",
    "categorySlug": "generator-va-dvijoklar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "CLASSIC",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306922_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "DVIJOK CLASSIC CLM1550UZ\n\n• Kuchlanishi: 220V\n• Ishlash quvvati: 8 kva\n• Bok hajmi: 28L\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Kuchlanishi",
        "value": "220V"
      },
      {
        "label": "Ishlash quvvati",
        "value": "8 kva"
      },
      {
        "label": "Bok hajmi",
        "value": "28L"
      },
      {
        "label": "Toifa",
        "value": "Generator va Dvijoklar"
      },
      {
        "label": "Brend",
        "value": "CLASSIC"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:23.747Z"
  },
  {
    "_id": "prod_perfarator-crown-2-26-3523",
    "id": "prod_perfarator-crown-2-26-3523",
    "title": "PERFARATOR CROWN 2-26",
    "slug": "perfarator-crown-2-26-3523",
    "sku": "PRD-323523",
    "price": 300000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "CROWN",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307071_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "PERFARATOR CROWN 2-26\n\n• Oborot: 870r/min\n• Patron: 26mm\n\n1300W\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "870r/min"
      },
      {
        "label": "Patron",
        "value": "26mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "CROWN"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:23.523Z"
  },
  {
    "_id": "prod_shurpavyort-3479",
    "id": "prod_shurpavyort-3479",
    "title": "Shurpavyort",
    "slug": "shurpavyort-3479",
    "sku": "PRD-323479",
    "price": 300000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307023_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort\n\n• Milano: 16.8V\n• Oborot: 500-1650r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Milano",
        "value": "16.8V"
      },
      {
        "label": "Oborot",
        "value": "500-1650r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:23.479Z"
  },
  {
    "_id": "prod_nasos-alfagrand-550f-3283",
    "id": "prod_nasos-alfagrand-550f-3283",
    "title": "NASOS 💦 Alfagrand 550f",
    "slug": "nasos-alfagrand-550f-3283",
    "sku": "PRD-323283",
    "price": 700000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Alfagrand",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306940_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦 Alfagrand 550f\n\n• Oborot: 2860r/min\n\n💧Suhoy Zashita\n1 yil kafolat\n100%MIS abmotka\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "2860r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Alfagrand"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:23.283Z"
  },
  {
    "_id": "prod_nasos-shimge-pw-370z-3214",
    "id": "prod_nasos-shimge-pw-370z-3214",
    "title": "NASOS 💦 SHIMGE PW-370Z",
    "slug": "nasos-shimge-pw-370z-3214",
    "sku": "PW-370Z",
    "price": 870000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "SHIMGE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306813_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦 SHIMGE PW-370Z\n\n• Oborot: 3000r/min\n\n💧Suhoy Zashita\n1 yil kafolat\n100%MIS abmotka\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "3000r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "SHIMGE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:23.214Z"
  },
  {
    "_id": "prod_pcholka-rikord-r50036-2758",
    "id": "prod_pcholka-rikord-r50036-2758",
    "title": "PCHOLKA RIKORD R50036",
    "slug": "pcholka-rikord-r50036-2758",
    "sku": "PRD-322758",
    "price": 400000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "RIKORD",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306741_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "PCHOLKA RIKORD R50036\n\n• 💿Diametr: 125mm\n\n1530W\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "💿Diametr",
        "value": "125mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "RIKORD"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:22.758Z"
  },
  {
    "_id": "prod_kampressor-bezshum-shifoo-2660",
    "id": "prod_kampressor-bezshum-shifoo-2660",
    "title": "Kampressor Bezshum SHIFOO",
    "slug": "kampressor-bezshum-shifoo-2660",
    "sku": "PRD-322660",
    "price": 2470000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Kampressor",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306734_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor Bezshum SHIFOO\n\n• Quvvat: 1.5HP\n• Bosim: 8 bar\n• Bak hajmi: 50L\n\n2 Ta Mator 2 ta Porshen\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1.5HP"
      },
      {
        "label": "Bosim",
        "value": "8 bar"
      },
      {
        "label": "Bak hajmi",
        "value": "50L"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Kampressor"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:22.660Z"
  },
  {
    "_id": "prod_nasos-taifu-370-2483",
    "id": "prod_nasos-taifu-370-2483",
    "title": "NASOS 💦 TAIFU 370",
    "slug": "nasos-taifu-370-2483",
    "sku": "PRD-322483",
    "price": 770000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "TAIFU",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306975_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦 TAIFU 370\n\n• Oborot: 2850r/min\n\n2 yil kafolat\n100%MIS abmotka\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "2850r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "TAIFU"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:22.483Z"
  },
  {
    "_id": "prod_nasos-2162",
    "id": "prod_nasos-2162",
    "title": "NASOS 💦",
    "slug": "nasos-2162",
    "sku": "PRD-322162",
    "price": 550000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "RAMOS",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307116_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦\n\n• RAMOS: 550W\n• Oborot: 3000r/min\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "RAMOS",
        "value": "550W"
      },
      {
        "label": "Oborot",
        "value": "3000r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "RAMOS"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:22.162Z"
  },
  {
    "_id": "prod_shurpavyort-2059",
    "id": "prod_shurpavyort-2059",
    "title": "Shurpavyort",
    "slug": "shurpavyort-2059",
    "sku": "PRD-322059",
    "price": 330000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306714_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort\n\n• Usta x02: 10mm\n• Oborot: 1150r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Usta x02",
        "value": "10mm"
      },
      {
        "label": "Oborot",
        "value": "1150r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:22.059Z"
  },
  {
    "_id": "prod_shurpavyort-bosch-1769",
    "id": "prod_shurpavyort-bosch-1769",
    "title": "Shurpavyort BOSCH",
    "slug": "shurpavyort-bosch-1769",
    "sku": "PRD-321769",
    "price": 200000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "BOSCH",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-305052_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort BOSCH\n\n• Oborot: 850-2200r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "850-2200r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "BOSCH"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:21.769Z"
  },
  {
    "_id": "prod_serkularka-none-cs1500-185-pro-1698",
    "id": "prod_serkularka-none-cs1500-185-pro-1698",
    "title": "SERKULARKA NONE CS1500/185-PRO",
    "slug": "serkularka-none-cs1500-185-pro-1698",
    "sku": "CS1500",
    "price": 570000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "NONE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307053_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "SERKULARKA NONE CS1500/185-PRO\n\n• 💿Diametr: 185mm\n\n1500W\n6 OY Kafolat\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "💿Diametr",
        "value": "185mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "NONE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:21.698Z"
  },
  {
    "_id": "prod_charx-shturm-st-30125st-1588",
    "id": "prod_charx-shturm-st-30125st-1588",
    "title": "Charx Shturm ST-30125st",
    "slug": "charx-shturm-st-30125st-1588",
    "sku": "PRD-321588",
    "price": 370000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Charx",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306913_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Charx Shturm ST-30125st\n\n• Quvvat: 250w\n• Oborot: 2980r/min\n• 🔘Diametr: 125x16x12.7mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "250w"
      },
      {
        "label": "Oborot",
        "value": "2980r/min"
      },
      {
        "label": "🔘Diametr",
        "value": "125x16x12.7mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Charx"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:21.588Z"
  },
  {
    "_id": "prod_nasos-usta-pw-250-1496",
    "id": "prod_nasos-usta-pw-250-1496",
    "title": "NASOS 💦 USTA PW-250",
    "slug": "nasos-usta-pw-250-1496",
    "sku": "PW-250",
    "price": 500000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "USTA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306865_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦 USTA PW-250\n\n• Oborot: 3000r/min\n\n💧Suhoy Zashita\n1 yil garantiya\n100%MIS Abmotka\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "3000r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "USTA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:21.496Z"
  },
  {
    "_id": "prod_serkularka-rubin-p18501-1436",
    "id": "prod_serkularka-rubin-p18501-1436",
    "title": "SERKULARKA RUBIN P18501",
    "slug": "serkularka-rubin-p18501-1436",
    "sku": "PRD-321436",
    "price": 480000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "RUBIN",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306830_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "SERKULARKA RUBIN P18501\n\n• 💿Diametr: 185mm\n\n1600W\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "💿Diametr",
        "value": "185mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "RUBIN"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:21.436Z"
  },
  {
    "_id": "prod_nasos-shimge-pw-550z-1358",
    "id": "prod_nasos-shimge-pw-550z-1358",
    "title": "NASOS 💦 SHIMGE PW-550Z",
    "slug": "nasos-shimge-pw-550z-1358",
    "sku": "PW-550Z",
    "price": 970000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "SHIMGE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307031_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦 SHIMGE PW-550Z\n\n• Oborot: 3000r/min\n\n💧Suhoy Zashita\n1 yil kafolat\n100%MIS abmotka\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "3000r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "SHIMGE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:21.358Z"
  },
  {
    "_id": "prod_pcholka-ubay-1221",
    "id": "prod_pcholka-ubay-1221",
    "title": "PCHOLKA UBAY",
    "slug": "pcholka-ubay-1221",
    "sku": "PRD-321221",
    "price": 400000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "UBAY",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306818_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "PCHOLKA UBAY\n\n• 💿Diametr: 125mm\n\n1500W\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "💿Diametr",
        "value": "125mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "UBAY"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:21.221Z"
  },
  {
    "_id": "prod_charx-shturm-st-30150st-0994",
    "id": "prod_charx-shturm-st-30150st-0994",
    "title": "Charx Shturm ST-30150st",
    "slug": "charx-shturm-st-30150st-0994",
    "sku": "PRD-320994",
    "price": 425000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Charx",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307012_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Charx Shturm ST-30150st\n\n• Quvvat: 300w\n• Oborot: 2950r/min\n• 🔘Diametr: 150x16x12.7mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "300w"
      },
      {
        "label": "Oborot",
        "value": "2950r/min"
      },
      {
        "label": "🔘Diametr",
        "value": "150x16x12.7mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Charx"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:20.994Z"
  },
  {
    "_id": "prod_perfarator-richda-rhdh2-26-0768",
    "id": "prod_perfarator-richda-rhdh2-26-0768",
    "title": "PERFARATOR RICHDA RHDH2-26",
    "slug": "perfarator-richda-rhdh2-26-0768",
    "sku": "RHDH2-26",
    "price": 400000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "RICHDA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306726_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "PERFARATOR RICHDA RHDH2-26\n\n• Oborot: 1100r/min\n• Patron: 26mm\n\n1500W\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "1100r/min"
      },
      {
        "label": "Patron",
        "value": "26mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "RICHDA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:20.768Z"
  },
  {
    "_id": "prod_kampressor-protex-pt-47050-0696",
    "id": "prod_kampressor-protex-pt-47050-0696",
    "title": "Kampressor Protex PT-47050",
    "slug": "kampressor-protex-pt-47050-0696",
    "sku": "PT-47050",
    "price": 1050000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "PROTEX",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307077_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor Protex PT-47050\n\n• Quvvat: 2.5HP\n• Oborot: 2800r/min\n• Bak hajmi: 50L\n• 🔩Silinder: 42mm\n\n💨havo hajmi 185L/min\nPorshiniga 1 yil serviz kafolat\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "2.5HP"
      },
      {
        "label": "Oborot",
        "value": "2800r/min"
      },
      {
        "label": "Bak hajmi",
        "value": "50L"
      },
      {
        "label": "🔩Silinder",
        "value": "42mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "PROTEX"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:20.696Z"
  },
  {
    "_id": "prod_perfarator-bosch-2-26-0538",
    "id": "prod_perfarator-bosch-2-26-0538",
    "title": "PERFARATOR BOSCH 2-26",
    "slug": "perfarator-bosch-2-26-0538",
    "sku": "PRD-320538",
    "price": 300000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "BOSCH",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307044_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "PERFARATOR BOSCH 2-26\n\n• Oborot: 850r/min\n• Patron: 26mm\n\n1300W\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "850r/min"
      },
      {
        "label": "Patron",
        "value": "26mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "BOSCH"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:20.538Z"
  },
  {
    "_id": "prod_dvijok-classic-clm6800uz-0041",
    "id": "prod_dvijok-classic-clm6800uz-0041",
    "title": "DVIJOK CLASSIC CLM6800UZ",
    "slug": "dvijok-classic-clm6800uz-0041",
    "sku": "CLM6800UZ",
    "price": 2700000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Generator va Dvijoklar",
    "category_slug": "generator-va-dvijoklar",
    "categorySlug": "generator-va-dvijoklar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "CLASSIC",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307019_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "DVIJOK CLASSIC CLM6800UZ\n\n• Kuchlanishi: 220V\n• Ishlash quvvati: 3 kva\n\nBenzin va propanda ishledi\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Kuchlanishi",
        "value": "220V"
      },
      {
        "label": "Ishlash quvvati",
        "value": "3 kva"
      },
      {
        "label": "Toifa",
        "value": "Generator va Dvijoklar"
      },
      {
        "label": "Brend",
        "value": "CLASSIC"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:20.041Z"
  },
  {
    "_id": "prod_drel-impulse-im5501-9931",
    "id": "prod_drel-impulse-im5501-9931",
    "title": "Drel Impulse IM5501",
    "slug": "drel-impulse-im5501-9931",
    "sku": "IM5501",
    "price": 250000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Elektr asboblar",
    "category_slug": "elektr-asboblar",
    "categorySlug": "elektr-asboblar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "IMPULSE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-307004_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Drel Impulse IM5501\n\n• Quvvat: 500w\n• Oborot: 2600r/min\n• 📀Patron diametr: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "500w"
      },
      {
        "label": "Oborot",
        "value": "2600r/min"
      },
      {
        "label": "📀Patron diametr",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Elektr asboblar"
      },
      {
        "label": "Brend",
        "value": "IMPULSE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:19.931Z"
  },
  {
    "_id": "prod_shtrabarez-biyoti-byt-1337-9819",
    "id": "prod_shtrabarez-biyoti-byt-1337-9819",
    "title": "SHTRABAREZ BIYOTI BYT-1337",
    "slug": "shtrabarez-biyoti-byt-1337-9819",
    "sku": "BYT-1337",
    "price": 950000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "BIYOTI",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306950_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "SHTRABAREZ BIYOTI BYT-1337\n\n• Pichoq olchami: 125mm\n• Kesish chuqurligi: 30mm\n• Kesish kengligi: 30mm\n• Oborot: 8000r/min\n\n1500W\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Pichoq olchami",
        "value": "125mm"
      },
      {
        "label": "Kesish chuqurligi",
        "value": "30mm"
      },
      {
        "label": "Kesish kengligi",
        "value": "30mm"
      },
      {
        "label": "Oborot",
        "value": "8000r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "BIYOTI"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:19.819Z"
  },
  {
    "_id": "prod_kampressor-bezshum-rikord-9762",
    "id": "prod_kampressor-bezshum-rikord-9762",
    "title": "Kampressor Bezshum RIKORD",
    "slug": "kampressor-bezshum-rikord-9762",
    "sku": "PRD-319762",
    "price": 1050000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Kampressor",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306991_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor Bezshum RIKORD\n\n• Bosim: 8 bar\n• Bak hajmi: 30L\n\n1 Ta Mator 2 ta Porshen\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Bosim",
        "value": "8 bar"
      },
      {
        "label": "Bak hajmi",
        "value": "30L"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Kampressor"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:19.762Z"
  },
  {
    "_id": "prod_shurpavyort-demak-9650",
    "id": "prod_shurpavyort-demak-9650",
    "title": "Shurpavyort DEMAK",
    "slug": "shurpavyort-demak-9650",
    "sku": "PRD-319650",
    "price": 570000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "OBOROT",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306708_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort DEMAK\n\n• Oborot: 7500-30000r/min\n• Patron: 13mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "7500-30000r/min"
      },
      {
        "label": "Patron",
        "value": "13mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "OBOROT"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:19.650Z"
  },
  {
    "_id": "prod_charx-biyoti-byt-bg02-9582",
    "id": "prod_charx-biyoti-byt-bg02-9582",
    "title": "Charx Biyoti BYT-BG02",
    "slug": "charx-biyoti-byt-bg02-9582",
    "sku": "BG02",
    "price": 380000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Charx",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306507_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Charx Biyoti BYT-BG02\n\n• Quvvat: 250w\n• Oborot: 2950r/min\n• 🔘Diametr: 150x20x12.7mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "250w"
      },
      {
        "label": "Oborot",
        "value": "2950r/min"
      },
      {
        "label": "🔘Diametr",
        "value": "150x20x12.7mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Charx"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:19.582Z"
  },
  {
    "_id": "prod_shurpavyort-9184",
    "id": "prod_shurpavyort-9184",
    "title": "Shurpavyort",
    "slug": "shurpavyort-9184",
    "sku": "PRD-319184",
    "price": 480000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306958_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort\n\n• Usta x03: 13mm\n• Oborot: 1150r/min\n• Patron: 13mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Usta x03",
        "value": "13mm"
      },
      {
        "label": "Oborot",
        "value": "1150r/min"
      },
      {
        "label": "Patron",
        "value": "13mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:19.184Z"
  },
  {
    "_id": "prod_shurpavyort-8696",
    "id": "prod_shurpavyort-8696",
    "title": "Shurpavyort",
    "slug": "shurpavyort-8696",
    "sku": "PRD-318696",
    "price": 480000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306700_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort\n\n• Milano: 48v\n• Oborot: 500-1650r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Milano",
        "value": "48v"
      },
      {
        "label": "Oborot",
        "value": "500-1650r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:18.696Z"
  },
  {
    "_id": "prod_kampressor-alfagrand-yp36501-8293",
    "id": "prod_kampressor-alfagrand-yp36501-8293",
    "title": "Kampressor Uragan YP36501",
    "slug": "kampressor-alfagrand-yp36501-8293",
    "sku": "YP36501",
    "price": 1350000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "URAGAN",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-304770_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor Uragan YP36501\n\n• Quvvat: 2200w\n• Oborot: 2800r/min\n• Bak hajmi: 50L\n\nBezshum 1 mator 2 porshin\n💨havo hajmi 198L/min\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "2200w"
      },
      {
        "label": "Oborot",
        "value": "2800r/min"
      },
      {
        "label": "Bak hajmi",
        "value": "50L"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "URAGAN"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:18.293Z",
    "updated_at": "2026-12-01T12:15:20.885Z"
  },
  {
    "_id": "prod_nasos-shimge-pw550-7869",
    "id": "prod_nasos-shimge-pw550-7869",
    "title": "NASOS 💦 SHIMGE PW550",
    "slug": "nasos-shimge-pw550-7869",
    "sku": "PW550",
    "price": 860000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "SHIMGE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306970_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦 SHIMGE PW550\n\n• Oborot: 3000r/min\n\n1 YIL kafolat\n100%MIS abmotka\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "3000r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "SHIMGE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:17.869Z"
  },
  {
    "_id": "prod_kampressor-bezshum-shifoo-7568",
    "id": "prod_kampressor-bezshum-shifoo-7568",
    "title": "Kampressor Bezshum SHIFOO",
    "slug": "kampressor-bezshum-shifoo-7568",
    "sku": "PRD-317568",
    "price": 1350000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Kampressor",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306836_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor Bezshum SHIFOO\n\n• Quvvat: 1 HP\n• Bosim: 8 bar\n• Bak hajmi: 50L\n\n1 TA MATOR 1 Porshen\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1 HP"
      },
      {
        "label": "Bosim",
        "value": "8 bar"
      },
      {
        "label": "Bak hajmi",
        "value": "50L"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Kampressor"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:17.568Z"
  },
  {
    "_id": "prod_kampressor-bezshum-uragan-7526",
    "id": "prod_kampressor-bezshum-uragan-7526",
    "title": "Kampressor Bezshum URAGAN",
    "slug": "kampressor-bezshum-uragan-7526",
    "sku": "PRD-317526",
    "price": 1350000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "URAGAN",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306748_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor Bezshum URAGAN\n\n• Bosim: 8 bar\n• Bak hajmi: 50L\n\n1 Ta Mator 2 ta Porshen\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Bosim",
        "value": "8 bar"
      },
      {
        "label": "Bak hajmi",
        "value": "50L"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "URAGAN"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:17.526Z"
  },
  {
    "_id": "prod_shurpavyort-7468",
    "id": "prod_shurpavyort-7468",
    "title": "Shurpavyort",
    "slug": "shurpavyort-7468",
    "sku": "PRD-317468",
    "price": 380000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306841_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort\n\n• Milano: 24V\n• Oborot: 500-1650r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Milano",
        "value": "24V"
      },
      {
        "label": "Oborot",
        "value": "500-1650r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:17.468Z"
  },
  {
    "_id": "prod_shurpavyort-7239",
    "id": "prod_shurpavyort-7239",
    "title": "Shurpavyort",
    "slug": "shurpavyort-7239",
    "sku": "PRD-317239",
    "price": 270000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-305021_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort\n\n• Usta x01: 10mm\n• Oborot: 1150r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Usta x01",
        "value": "10mm"
      },
      {
        "label": "Oborot",
        "value": "1150r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:17.239Z"
  },
  {
    "_id": "prod_shurpavyort-lfine-7083",
    "id": "prod_shurpavyort-lfine-7083",
    "title": "Shurpavyort LFINE",
    "slug": "shurpavyort-lfine-7083",
    "sku": "PRD-317083",
    "price": 250000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306718_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort LFINE\n\n• Oborot: 550-1550r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "550-1550r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:17.083Z"
  },
  {
    "_id": "prod_shurpavyort-6767",
    "id": "prod_shurpavyort-6767",
    "title": "Shurpavyort",
    "slug": "shurpavyort-6767",
    "sku": "PRD-316767",
    "price": 450000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306428_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort\n\n• Usta x03: 10mm\n• Oborot: 2000r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Usta x03",
        "value": "10mm"
      },
      {
        "label": "Oborot",
        "value": "2000r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:16.767Z"
  },
  {
    "_id": "prod_kampressor-zeromax-zr3550-6439",
    "id": "prod_kampressor-zeromax-zr3550-6439",
    "title": "Kampressor ZEROMAX ZR3550",
    "slug": "kampressor-zeromax-zr3550-6439",
    "sku": "ZR3550",
    "price": 1200000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "ZEROMAX",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300436_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor ZEROMAX ZR3550\n\n• Quvvat: 3.5HP\n• Oborot: 2800r/min\n• Bak hajmi: 50L\n• 🔩Silinder: 47mm\n\n💨havo hajmi 185L/min\nPorsheniga 1 yil serviz kafolati\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "3.5HP"
      },
      {
        "label": "Oborot",
        "value": "2800r/min"
      },
      {
        "label": "Bak hajmi",
        "value": "50L"
      },
      {
        "label": "🔩Silinder",
        "value": "47mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "ZEROMAX"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:16.439Z"
  },
  {
    "_id": "prod_4-1-nabor-chamadon-ferro-6184",
    "id": "prod_4-1-nabor-chamadon-ferro-6184",
    "title": "4/1 Nabor chamadon Ferro",
    "slug": "4-1-nabor-chamadon-ferro-6184",
    "sku": "PRD-316184",
    "price": 550000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Qo‘l asboblari",
    "category_slug": "qol-asboblari",
    "categorySlug": "qol-asboblari",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Ferro",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306824_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "4/1 Nabor chamadon Ferro\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Toifa",
        "value": "Qo‘l asboblari"
      },
      {
        "label": "Brend",
        "value": "Ferro"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:16.184Z"
  },
  {
    "_id": "prod_kampressor-oryol-6139",
    "id": "prod_kampressor-oryol-6139",
    "title": "Kampressor Oryol",
    "slug": "kampressor-oryol-6139",
    "sku": "PRD-316139",
    "price": 1100000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Kampressor",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306511_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor Oryol\n\n• Quvvat: 5HP\n• Oborot: 2850r/min\n• Bak hajmi: 50L\n\nPorshiniga 1 yil serviz kafolat\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "5HP"
      },
      {
        "label": "Oborot",
        "value": "2850r/min"
      },
      {
        "label": "Bak hajmi",
        "value": "50L"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Kampressor"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:16.139Z"
  },
  {
    "_id": "prod_dvijok-classic-clm3500uz-5425",
    "id": "prod_dvijok-classic-clm3500uz-5425",
    "title": "DVIJOK CLASSIC CLM3500UZ",
    "slug": "dvijok-classic-clm3500uz-5425",
    "sku": "CLM3500UZ",
    "price": 2400000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Generator va Dvijoklar",
    "category_slug": "generator-va-dvijoklar",
    "categorySlug": "generator-va-dvijoklar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "CLASSIC",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306783_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "DVIJOK CLASSIC CLM3500UZ\n\n• Kuchlanishi: 220V\n• Ishlash quvvati: 3 kva\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Kuchlanishi",
        "value": "220V"
      },
      {
        "label": "Ishlash quvvati",
        "value": "3 kva"
      },
      {
        "label": "Toifa",
        "value": "Generator va Dvijoklar"
      },
      {
        "label": "Brend",
        "value": "CLASSIC"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:15.425Z"
  },
  {
    "_id": "prod_kampressor-bezshum-richda-4999",
    "id": "prod_kampressor-bezshum-richda-4999",
    "title": "Kampressor Bezshum RICHDA",
    "slug": "kampressor-bezshum-richda-4999",
    "sku": "PRD-314999",
    "price": 950000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Kampressor",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306729_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor Bezshum RICHDA\n\n• Quvvat: 3.5HP\n• Bosim: 8 bar\n• Bak hajmi: 24L\n\n1 Ta Mator 1 ta Porshen\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "3.5HP"
      },
      {
        "label": "Bosim",
        "value": "8 bar"
      },
      {
        "label": "Bak hajmi",
        "value": "24L"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Kampressor"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:14.999Z"
  },
  {
    "_id": "prod_kampressor-bezshum-alfagrand-4716",
    "id": "prod_kampressor-bezshum-alfagrand-4716",
    "title": "Kampressor Bezshum ALFAGRAND",
    "slug": "kampressor-bezshum-alfagrand-4716",
    "sku": "PRD-314716",
    "price": 1900000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Kampressor",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306732_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Kampressor Bezshum ALFAGRAND\n\n• Quvvat: 4 HP\n• Bosim: 8 bar\n• Bak hajmi: 50L\n\n2 Ta Mator 4 ta Porshen\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "4 HP"
      },
      {
        "label": "Bosim",
        "value": "8 bar"
      },
      {
        "label": "Bak hajmi",
        "value": "50L"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Kampressor"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:14.716Z"
  },
  {
    "_id": "prod_shurpavyort-milvaikee-4472",
    "id": "prod_shurpavyort-milvaikee-4472",
    "title": "Shurpavyort Milvaikee",
    "slug": "shurpavyort-milvaikee-4472",
    "sku": "PRD-314472",
    "price": 200000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306703_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort Milvaikee\n\n• Oborot: 1350r/min\n• Patron: 13mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "1350r/min"
      },
      {
        "label": "Patron",
        "value": "13mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:14.472Z"
  },
  {
    "_id": "prod_shurpavyort-4380",
    "id": "prod_shurpavyort-4380",
    "title": "Shurpavyort",
    "slug": "shurpavyort-4380",
    "sku": "PRD-314380",
    "price": 300000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306723_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort\n\n• Usta x01: 13mm\n• Oborot: 1150r/min\n• Patron: 13mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Usta x01",
        "value": "13mm"
      },
      {
        "label": "Oborot",
        "value": "1150r/min"
      },
      {
        "label": "Patron",
        "value": "13mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:14.380Z"
  },
  {
    "_id": "prod_shurpavyort-biyoti-1015c-4162",
    "id": "prod_shurpavyort-biyoti-1015c-4162",
    "title": "Shurpavyort BIYOTI 1015C",
    "slug": "shurpavyort-biyoti-1015c-4162",
    "sku": "PRD-314162",
    "price": 280000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "BIYOTI",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306681_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort BIYOTI 1015C\n\n• Oborot: 1400r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "1400r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "BIYOTI"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:14.162Z"
  },
  {
    "_id": "prod_perfarator-milano-mi2-26-3566",
    "id": "prod_perfarator-milano-mi2-26-3566",
    "title": "PERFARATOR Milano MI2-26",
    "slug": "perfarator-milano-mi2-26-3566",
    "sku": "MI2-26",
    "price": 400000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "MILANO",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306653_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "PERFARATOR Milano MI2-26\n\n• Oborot: 850r/min\n• Patron: 26mm\n\n850W\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "850r/min"
      },
      {
        "label": "Patron",
        "value": "26mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "MILANO"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:13.567Z"
  },
  {
    "_id": "prod_nasos-alfagrand-750f-3195",
    "id": "prod_nasos-alfagrand-750f-3195",
    "title": "NASOS 💦 Alfagrand 750f",
    "slug": "nasos-alfagrand-750f-3195",
    "sku": "PRD-313195",
    "price": 750000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Alfagrand",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306711_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦 Alfagrand 750f\n\n• Oborot: 2860r/min\n\n💧Suhoy Zashita\n1 yil kafolat\n100%MIS abmotka\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "2860r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Alfagrand"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:13.195Z"
  },
  {
    "_id": "prod_shurpavyort-crown-2189",
    "id": "prod_shurpavyort-crown-2189",
    "title": "Shurpavyort CROWN",
    "slug": "shurpavyort-crown-2189",
    "sku": "PRD-312189",
    "price": 200000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "CROWN",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306701_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort CROWN\n\n• Oborot: 850-2200r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "850-2200r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "CROWN"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:12.189Z"
  },
  {
    "_id": "prod_shurpavyort-powerful-1673",
    "id": "prod_shurpavyort-powerful-1673",
    "title": "Shurpavyort POWERFUL",
    "slug": "shurpavyort-powerful-1673",
    "sku": "PRD-311673",
    "price": 300000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Shurpavyort",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306684_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort POWERFUL\n\n• Oborot: 1400r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "1400r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Shurpavyort"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:11.673Z"
  },
  {
    "_id": "prod_shurpavyort-ubay-1015-0552",
    "id": "prod_shurpavyort-ubay-1015-0552",
    "title": "Shurpavyort UBAY 1015",
    "slug": "shurpavyort-ubay-1015-0552",
    "sku": "PRD-310552",
    "price": 250000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "UBAY",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306521_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort UBAY 1015\n\n• Oborot: 1400r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "1400r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "UBAY"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:10.552Z"
  },
  {
    "_id": "prod_tarsofka-rikord-r80211-9585",
    "id": "prod_tarsofka-rikord-r80211-9585",
    "title": "Tarsofka Rikord R80211",
    "slug": "tarsofka-rikord-r80211-9585",
    "sku": "PRD-309585",
    "price": 1100000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "RIKORD",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-304473_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Tarsofka Rikord R80211\n\n• Quvvat: 1650w\n• Oborot: 6000r/min\n• 📀 Diametr disk: 255mm\n\n📐45°gradus\nFors ham kesadi\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1650w"
      },
      {
        "label": "Oborot",
        "value": "6000r/min"
      },
      {
        "label": "📀 Diametr disk",
        "value": "255mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "RIKORD"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:09.585Z"
  },
  {
    "_id": "prod_shurpavyort-ubay-1015c-8474",
    "id": "prod_shurpavyort-ubay-1015c-8474",
    "title": "Shurpavyort UBAY 1015C",
    "slug": "shurpavyort-ubay-1015c-8474",
    "sku": "PRD-308474",
    "price": 280000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "UBAY",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-306424_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Shurpavyort UBAY 1015C\n\n• Oborot: 1400r/min\n• Patron: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Oborot",
        "value": "1400r/min"
      },
      {
        "label": "Patron",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "UBAY"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:08.474Z"
  },
  {
    "_id": "prod_balgarka-biyoti-byt-1257-8339",
    "id": "prod_balgarka-biyoti-byt-1257-8339",
    "title": "Balgarka Biyoti BYT-1257",
    "slug": "balgarka-biyoti-byt-1257-8339",
    "sku": "BYT-1257",
    "price": 250000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "BIYOTI",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-304425_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Balgarka Biyoti BYT-1257\n\n• Quvvat: 750w\n• Oborot: 3000-11000r/min\n• 📀Disk Diametr: 125mm\n\n🎚️6 Hil skoris\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "750w"
      },
      {
        "label": "Oborot",
        "value": "3000-11000r/min"
      },
      {
        "label": "📀Disk Diametr",
        "value": "125mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "BIYOTI"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:08.339Z"
  },
  {
    "_id": "prod_tarsofka-eramax-er-1255-8139",
    "id": "prod_tarsofka-eramax-er-1255-8139",
    "title": "Tarsofka ERAMAX ER-1255",
    "slug": "tarsofka-eramax-er-1255-8139",
    "sku": "ER-1255",
    "price": 1000000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "ERAMAX",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-304150_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Tarsofka ERAMAX ER-1255\n\n• Quvvat: 1850w\n• Oborot: 4500r/min\n• 📀 Diametr disk: 255mm\n\n📐45°gradus\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1850w"
      },
      {
        "label": "Oborot",
        "value": "4500r/min"
      },
      {
        "label": "📀 Diametr disk",
        "value": "255mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "ERAMAX"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:08.139Z"
  },
  {
    "_id": "prod_tarsofka-7917",
    "id": "prod_tarsofka-7917",
    "title": "Tarsofka",
    "slug": "tarsofka-7917",
    "sku": "PRD-307917",
    "price": 1100000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "ERAMAX",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-304048_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Tarsofka\n\n• Quvvat: 1850w\n• Oborot: 4500r/min\n• 📀 Diametr disk: 255mm\n\nERAMAX ER-1255A\n📐45°gradus\nFors ham kesadi\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1850w"
      },
      {
        "label": "Oborot",
        "value": "4500r/min"
      },
      {
        "label": "📀 Diametr disk",
        "value": "255mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "ERAMAX"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:07.917Z"
  },
  {
    "_id": "prod_balgarka-impulse-im-18001-7632",
    "id": "prod_balgarka-impulse-im-18001-7632",
    "title": "Balgarka Impulse IM-18001",
    "slug": "balgarka-impulse-im-18001-7632",
    "sku": "IM-18001",
    "price": 500000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "IMPULSE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300401_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Balgarka Impulse IM-18001\n\n• Quvvat: 1800w\n• Oborot: 8500r/min\n• 📀Disk Diametr: 180mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1800w"
      },
      {
        "label": "Oborot",
        "value": "8500r/min"
      },
      {
        "label": "📀Disk Diametr",
        "value": "180mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "IMPULSE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:07.632Z"
  },
  {
    "_id": "prod_drel-ncc-6110-7440",
    "id": "prod_drel-ncc-6110-7440",
    "title": "Drel Ncc 6110",
    "slug": "drel-ncc-6110-7440",
    "sku": "PRD-307440",
    "price": 215000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Elektr asboblar",
    "category_slug": "elektr-asboblar",
    "categorySlug": "elektr-asboblar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "NCC",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-304008_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Drel Ncc 6110\n\n• Quvvat: 450w\n• Oborot: 3300r/min\n• 📀Patron Diametr: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "450w"
      },
      {
        "label": "Oborot",
        "value": "3300r/min"
      },
      {
        "label": "📀Patron Diametr",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Elektr asboblar"
      },
      {
        "label": "Brend",
        "value": "NCC"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:07.440Z"
  },
  {
    "_id": "prod_drel-samara-narxi-215-000-7364",
    "id": "prod_drel-samara-narxi-215-000-7364",
    "title": "🚨Drel SAMARA Narxi; 215.000",
    "slug": "drel-samara-narxi-215-000-7364",
    "sku": "PRD-307364",
    "price": 10550,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Elektr asboblar",
    "category_slug": "elektr-asboblar",
    "categorySlug": "elektr-asboblar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "SAMARA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299541_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "🚨Drel SAMARA Narxi; 215.000\n\n• 💪🏻Quvvati;: 550W\n\n(NARX KURSGA QARAB O'ZGARISHI MUMKUN)\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "💪🏻Quvvati;",
        "value": "550W"
      },
      {
        "label": "Toifa",
        "value": "Elektr asboblar"
      },
      {
        "label": "Brend",
        "value": "SAMARA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:07.364Z"
  },
  {
    "_id": "prod_balgarka-impulse-im-12501-7221",
    "id": "prod_balgarka-impulse-im-12501-7221",
    "title": "Balgarka Impulse IM-12501",
    "slug": "balgarka-impulse-im-12501-7221",
    "sku": "IM-12501",
    "price": 360000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "IMPULSE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300433_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Balgarka Impulse IM-12501\n\n• Quvvat: 1100w\n• Oborot: 10000r/min\n• 📀Disk Diametr: 125mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1100w"
      },
      {
        "label": "Oborot",
        "value": "10000r/min"
      },
      {
        "label": "📀Disk Diametr",
        "value": "125mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "IMPULSE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:07.221Z"
  },
  {
    "_id": "prod_drel-samara-narxi-235-000-6547",
    "id": "prod_drel-samara-narxi-235-000-6547",
    "title": "🚨Drel SAMARA Narxi; 235.000",
    "slug": "drel-samara-narxi-235-000-6547",
    "sku": "PRD-306547",
    "price": 10650,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Elektr asboblar",
    "category_slug": "elektr-asboblar",
    "categorySlug": "elektr-asboblar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "SAMARA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299678_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "🚨Drel SAMARA Narxi; 235.000\n\n• 💪🏻Quvvati;: 650W\n\n(NARX KURSGA QARAB O'ZGARISHI MUMKUN)\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "💪🏻Quvvati;",
        "value": "650W"
      },
      {
        "label": "Toifa",
        "value": "Elektr asboblar"
      },
      {
        "label": "Brend",
        "value": "SAMARA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:06.547Z"
  },
  {
    "_id": "prod_dvijok-classic-clm4000uz-6487",
    "id": "prod_dvijok-classic-clm4000uz-6487",
    "title": "DVIJOK CLASSIC CLM4000UZ",
    "slug": "dvijok-classic-clm4000uz-6487",
    "sku": "CLM4000UZ",
    "price": 2700000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Generator va Dvijoklar",
    "category_slug": "generator-va-dvijoklar",
    "categorySlug": "generator-va-dvijoklar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "CLASSIC",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300919_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "DVIJOK CLASSIC CLM4000UZ\n\n• Kuchlanishi: 220V\n• Ishlash quvvati: 3 kva\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Kuchlanishi",
        "value": "220V"
      },
      {
        "label": "Ishlash quvvati",
        "value": "3 kva"
      },
      {
        "label": "Toifa",
        "value": "Generator va Dvijoklar"
      },
      {
        "label": "Brend",
        "value": "CLASSIC"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:06.487Z"
  },
  {
    "_id": "prod_kuluch-nabor-46-talik-6391",
    "id": "prod_kuluch-nabor-46-talik-6391",
    "title": "💁‍♂️Kuluch Nabor 46 talik",
    "slug": "kuluch-nabor-46-talik-6391",
    "sku": "PRD-306391",
    "price": 85000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Qo‘l asboblari",
    "category_slug": "qol-asboblari",
    "categorySlug": "qol-asboblari",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Kuluch",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299755_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "💁‍♂️Kuluch Nabor 46 talik\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Toifa",
        "value": "Qo‘l asboblari"
      },
      {
        "label": "Brend",
        "value": "Kuluch"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:06.391Z"
  },
  {
    "_id": "prod_zeromax-benzopila-6183",
    "id": "prod_zeromax-benzopila-6183",
    "title": "ZEROMAX Benzopila",
    "slug": "zeromax-benzopila-6183",
    "sku": "PRD-306183",
    "price": 650000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "ZEROMAX",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299588_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "ZEROMAX Benzopila\n\n• Motor: 58cc\n\n6oy serviz kafolat\nShina 38talik\nSep 38talik\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Motor",
        "value": "58cc"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "ZEROMAX"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:06.183Z"
  },
  {
    "_id": "prod_drel-texa-t-narxi-200-000-5972",
    "id": "prod_drel-texa-t-narxi-200-000-5972",
    "title": "🚨Drel TEXA T- Narxi; 200.000",
    "slug": "drel-texa-t-narxi-200-000-5972",
    "sku": "PRD-305972",
    "price": 34008,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Elektr asboblar",
    "category_slug": "elektr-asboblar",
    "categorySlug": "elektr-asboblar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "TEXA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299609_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "🚨Drel TEXA T- Narxi; 200.000\n\n• 💪🏻Quvvati;: 600W\n\n💁‍♂️oborot 0-3000r/min\n(NARX KURSGA QARAB O'ZGARISHI MUMKUN)\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "💪🏻Quvvati;",
        "value": "600W"
      },
      {
        "label": "Toifa",
        "value": "Elektr asboblar"
      },
      {
        "label": "Brend",
        "value": "TEXA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:05.972Z"
  },
  {
    "_id": "prod_oligen-benzopila-5666",
    "id": "prod_oligen-benzopila-5666",
    "title": "OLIGEN Benzopila",
    "slug": "oligen-benzopila-5666",
    "sku": "PRD-305666",
    "price": 600000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "OLIGEN",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300454_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "OLIGEN Benzopila\n\n• Motor: 58cc\n\nAlyumin korpus\n2ta purjinalik\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Motor",
        "value": "58cc"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "OLIGEN"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:05.666Z"
  },
  {
    "_id": "prod_kuluch-nabor-94-talik-5339",
    "id": "prod_kuluch-nabor-94-talik-5339",
    "title": "💁‍♂️Kuluch Nabor 94 talik",
    "slug": "kuluch-nabor-94-talik-5339",
    "sku": "PRD-305339",
    "price": 370000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Qo‘l asboblari",
    "category_slug": "qol-asboblari",
    "categorySlug": "qol-asboblari",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Kuluch",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300342_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "💁‍♂️Kuluch Nabor 94 talik\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Toifa",
        "value": "Qo‘l asboblari"
      },
      {
        "label": "Brend",
        "value": "Kuluch"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:05.339Z"
  },
  {
    "_id": "prod_charx-aparat-biyoti-150mm-4843",
    "id": "prod_charx-aparat-biyoti-150mm-4843",
    "title": "Charx aparat Biyoti 150mm",
    "slug": "charx-aparat-biyoti-150mm-4843",
    "sku": "PRD-304843",
    "price": 380000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Charx",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299569_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Charx aparat Biyoti 150mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Charx"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:04.843Z"
  },
  {
    "_id": "prod_charx-aparat-biyoti-125mm-4616",
    "id": "prod_charx-aparat-biyoti-125mm-4616",
    "title": "Charx aparat Biyoti 125mm",
    "slug": "charx-aparat-biyoti-125mm-4616",
    "sku": "PRD-304616",
    "price": 285000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Charx",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300191_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Charx aparat Biyoti 125mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Charx"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:04.616Z"
  },
  {
    "_id": "prod_charx-aparat-biyoti-200mm-4306",
    "id": "prod_charx-aparat-biyoti-200mm-4306",
    "title": "Charx aparat Biyoti 200mm",
    "slug": "charx-aparat-biyoti-200mm-4306",
    "sku": "PRD-304306",
    "price": 470000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Charx",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299685_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Charx aparat Biyoti 200mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "Charx"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:04.306Z"
  },
  {
    "_id": "prod_balgarka-makita-3670",
    "id": "prod_balgarka-makita-3670",
    "title": "Balgarka Makita",
    "slug": "balgarka-makita-3670",
    "sku": "PRD-303670",
    "price": 240000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "MAKITA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300440_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Balgarka Makita\n\n• Quvvat: 1100w\n• Oborot: 11000r/min\n• 📀Disk Diametr: 125mm\n\n🎚️6 Hil skoris\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1100w"
      },
      {
        "label": "Oborot",
        "value": "11000r/min"
      },
      {
        "label": "📀Disk Diametr",
        "value": "125mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "MAKITA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:03.670Z"
  },
  {
    "_id": "prod_balgarka-patriot-ag232-3626",
    "id": "prod_balgarka-patriot-ag232-3626",
    "title": "Balgarka Patriot AG232",
    "slug": "balgarka-patriot-ag232-3626",
    "sku": "AG232",
    "price": 1050000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "PATRIOT",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300392_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Balgarka Patriot AG232\n\n• Quvvat: 2200w\n• Oborot: 8500r/min\n• 📀Disk Diametr: 230mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "2200w"
      },
      {
        "label": "Oborot",
        "value": "8500r/min"
      },
      {
        "label": "📀Disk Diametr",
        "value": "230mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "PATRIOT"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:03.626Z"
  },
  {
    "_id": "prod_balgarka-rikord-r-23002-3369",
    "id": "prod_balgarka-rikord-r-23002-3369",
    "title": "Balgarka Rikord R 23002",
    "slug": "balgarka-rikord-r-23002-3369",
    "sku": "PRD-303369",
    "price": 630000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Balgarka",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300416_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Balgarka Rikord R 23002\n\n• Quvvat: 2400w\n• Oborot: 6500r/min\n• 📀Disk Diametr: 230mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "2400w"
      },
      {
        "label": "Oborot",
        "value": "6500r/min"
      },
      {
        "label": "📀Disk Diametr",
        "value": "230mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "Balgarka"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:03.369Z"
  },
  {
    "_id": "prod_balgarka-biyoti-byt-1802-3238",
    "id": "prod_balgarka-biyoti-byt-1802-3238",
    "title": "Balgarka Biyoti BYT-1802",
    "slug": "balgarka-biyoti-byt-1802-3238",
    "sku": "BYT-1802",
    "price": 435000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "BIYOTI",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299574_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Balgarka Biyoti BYT-1802\n\n• Quvvat: 1800w\n• Oborot: 8500r/min\n• 📀Disk Diametr: 180mm\n\n🎚️6 Hil skoris\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1800w"
      },
      {
        "label": "Oborot",
        "value": "8500r/min"
      },
      {
        "label": "📀Disk Diametr",
        "value": "180mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "BIYOTI"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:03.238Z"
  },
  {
    "_id": "prod_drel-texa-t-34008-3125",
    "id": "prod_drel-texa-t-34008-3125",
    "title": "Drel Texa T-34008",
    "slug": "drel-texa-t-34008-3125",
    "sku": "PRD-303125",
    "price": 180000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Elektr asboblar",
    "category_slug": "elektr-asboblar",
    "categorySlug": "elektr-asboblar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Texa",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300407_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Drel Texa T-34008\n\n• Quvvat: 600w\n• Oborot: 3000r/min\n• 📀Patron Diametr: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "600w"
      },
      {
        "label": "Oborot",
        "value": "3000r/min"
      },
      {
        "label": "📀Patron Diametr",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Elektr asboblar"
      },
      {
        "label": "Brend",
        "value": "Texa"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:03.125Z"
  },
  {
    "_id": "prod_drel-none-ed400-10-1-3026",
    "id": "prod_drel-none-ed400-10-1-3026",
    "title": "Drel None ED400/10-1",
    "slug": "drel-none-ed400-10-1-3026",
    "sku": "ED400",
    "price": 220000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Elektr asboblar",
    "category_slug": "elektr-asboblar",
    "categorySlug": "elektr-asboblar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "NONE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300427_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Drel None ED400/10-1\n\n• Quvvat: 400w\n• Oborot: 2800r/min\n• 📀Patron Diametr: 10mm\n\n6 Oy kafolat\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "400w"
      },
      {
        "label": "Oborot",
        "value": "2800r/min"
      },
      {
        "label": "📀Patron Diametr",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Elektr asboblar"
      },
      {
        "label": "Brend",
        "value": "NONE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:03.026Z"
  },
  {
    "_id": "prod_tarsofka-none-nms200-255-1-2881",
    "id": "prod_tarsofka-none-nms200-255-1-2881",
    "title": "Tarsofka NONE NMS200/255-1",
    "slug": "tarsofka-none-nms200-255-1-2881",
    "sku": "NMS200",
    "price": 1350000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "NONE",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299760_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Tarsofka NONE NMS200/255-1\n\n• Quvvat: 2300w\n• Oborot: 5000r/min\n• 📀 Diametr disk: 255mm\n\n📐45°gradus\nFors ham kesadi\n6 OY kafolat\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "2300w"
      },
      {
        "label": "Oborot",
        "value": "5000r/min"
      },
      {
        "label": "📀 Diametr disk",
        "value": "255mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "NONE"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:02.881Z"
  },
  {
    "_id": "prod_tarsofka-biyoti-byt-ms305-2606",
    "id": "prod_tarsofka-biyoti-byt-ms305-2606",
    "title": "Tarsofka Biyoti BYT-MS305",
    "slug": "tarsofka-biyoti-byt-ms305-2606",
    "sku": "MS305",
    "price": 2300000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "Tarsofka",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300411_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Tarsofka Biyoti BYT-MS305\n\n• Quvvat: 1800w\n• Oborot: 3800r/min\n• 📀 Diametr disk: 305mm\n\n📐45°gradus\nFors ham kesadi\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1800w"
      },
      {
        "label": "Oborot",
        "value": "3800r/min"
      },
      {
        "label": "📀 Diametr disk",
        "value": "305mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "Tarsofka"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:02.606Z"
  },
  {
    "_id": "prod_balgarka-boda-g21-100-2449",
    "id": "prod_balgarka-boda-g21-100-2449",
    "title": "Balgarka Boda G21-100",
    "slug": "balgarka-boda-g21-100-2449",
    "sku": "G21-100",
    "price": 450000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "BODA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300387_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Balgarka Boda G21-100\n\n• Quvvat: 720w\n• Oborot: 11000r/min\n• 📀Disk Diametr: 100mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "720w"
      },
      {
        "label": "Oborot",
        "value": "11000r/min"
      },
      {
        "label": "📀Disk Diametr",
        "value": "100mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "BODA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:02.449Z"
  },
  {
    "_id": "prod_drel-samara-ca-10550-2388",
    "id": "prod_drel-samara-ca-10550-2388",
    "title": "Drel Samara CA-10550",
    "slug": "drel-samara-ca-10550-2388",
    "sku": "CA-10550",
    "price": 220000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Elektr asboblar",
    "category_slug": "elektr-asboblar",
    "categorySlug": "elektr-asboblar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "SAMARA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300383_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Drel Samara CA-10550\n\n• Quvvat: 550w\n• Oborot: 3000r/min\n• 📀Patron Diametr: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "550w"
      },
      {
        "label": "Oborot",
        "value": "3000r/min"
      },
      {
        "label": "📀Patron Diametr",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Elektr asboblar"
      },
      {
        "label": "Brend",
        "value": "SAMARA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:02.388Z"
  },
  {
    "_id": "prod_drel-dewalt-gex125-3ae-2366",
    "id": "prod_drel-dewalt-gex125-3ae-2366",
    "title": "Drel Dewalt GEX125-3AE",
    "slug": "drel-dewalt-gex125-3ae-2366",
    "sku": "GEX125-3AE",
    "price": 150000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Elektr asboblar",
    "category_slug": "elektr-asboblar",
    "categorySlug": "elektr-asboblar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "DEWALT",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-299602_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Drel Dewalt GEX125-3AE\n\n• Quvvat: 350w\n• Oborot: 3500r/min\n• 📀Patron Diametr: 10mm\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "350w"
      },
      {
        "label": "Oborot",
        "value": "3500r/min"
      },
      {
        "label": "📀Patron Diametr",
        "value": "10mm"
      },
      {
        "label": "Toifa",
        "value": "Elektr asboblar"
      },
      {
        "label": "Brend",
        "value": "DEWALT"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:02.366Z"
  },
  {
    "_id": "prod_tarsofka-boda-m6-255-2324",
    "id": "prod_tarsofka-boda-m6-255-2324",
    "title": "Tarsofka BODA M6-255",
    "slug": "tarsofka-boda-m6-255-2324",
    "sku": "M6-255",
    "price": 900000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Bo‘yoq va Qurilish",
    "category_slug": "boyoq-va-qurilish",
    "categorySlug": "boyoq-va-qurilish",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "BODA",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300446_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "Tarsofka BODA M6-255\n\n• Quvvat: 1800w\n• Oborot: 6000r/min\n• 📀 Diametr disk: 255mm\n\n📐45°gradus\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "Quvvat",
        "value": "1800w"
      },
      {
        "label": "Oborot",
        "value": "6000r/min"
      },
      {
        "label": "📀 Diametr disk",
        "value": "255mm"
      },
      {
        "label": "Toifa",
        "value": "Bo‘yoq va Qurilish"
      },
      {
        "label": "Brend",
        "value": "BODA"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:02.324Z"
  },
  {
    "_id": "prod_nasos-1614",
    "id": "prod_nasos-1614",
    "title": "NASOS 💦",
    "slug": "nasos-1614",
    "sku": "PRD-301615",
    "price": 580000,
    "oldPrice": 0,
    "old_price": 0,
    "discountPercent": 0,
    "discount_percent": 0,
    "category": "Payvand va Kompressorlar",
    "category_slug": "payvand-va-kompressorlar",
    "categorySlug": "payvand-va-kompressorlar",
    "department": "katalog",
    "departmentName": "Katalog",
    "subcategory": "",
    "brand": "RAMOS",
    "stock": 25,
    "inStock": true,
    "in_stock": true,
    "rating": 5,
    "reviews_count": 0,
    "images": [
      "/uploads/prod-300622_1.jpg"
    ],
    "is_bestseller": true,
    "is_new_arrival": true,
    "is_weekly_deal": false,
    "variantLabel": "",
    "variants": [],
    "description": "NASOS 💦\n\n• RAMOS: 750W\n• Oborot: 3000r/min\n\nOptom uchun:\nLocation sticker ustiga bosing",
    "specifications": [
      {
        "label": "RAMOS",
        "value": "750W"
      },
      {
        "label": "Oborot",
        "value": "3000r/min"
      },
      {
        "label": "Toifa",
        "value": "Payvand va Kompressorlar"
      },
      {
        "label": "Brend",
        "value": "RAMOS"
      },
      {
        "label": "Holati",
        "value": "Yangi"
      }
    ],
    "created_at": "2026-12-01T12:15:01.618Z"
  }
];

export const defaultBanners = [];

export const defaultCoupons = [];

export const defaultReviews = [];

export const defaultOrders = [];

// Local storage collection helpers
export function getLocalCollection(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (err) {
    console.warn('LocalStorage read error:', err);
    return fallback;
  }
}

export function saveLocalCollection(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.warn('LocalStorage write error:', err);
  }
}
