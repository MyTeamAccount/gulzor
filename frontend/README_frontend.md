# Gulzor Plant Marketplace - Frontend

Zamonaviy, chiroyli va responsive frontend ilovasi React, TypeScript, Vite va Tailwind CSS yordamida yaratilgan.

## 🚀 Tez boshlash

### Talablar
- Node.js 18+ 
- npm yoki yarn

### O'rnatish
```bash
cd frontend
npm install
```

### Ishlatish
```bash
npm run dev
```

Frontend `http://localhost:5173` da ishga tushadi.

## 🏗️ Loyiha tuzilishi

```
frontend/
├── src/
│   ├── components/          # Qayta ishlatiluvchi komponentlar
│   │   ├── Button.tsx      # Asosiy tugma komponenti
│   │   ├── Card.tsx        # Karta komponenti
│   │   ├── Carousel.tsx    # Karusel komponenti
│   │   ├── Modal.tsx       # Modal oynasi
│   │   ├── StatCard.tsx    # Statistika karti
│   │   ├── Toast.tsx       # Bildirishnoma
│   │   ├── ImageGallery.tsx # Rasmlar galereyasi
│   │   └── index.ts        # Komponentlar eksporti
│   ├── hooks/              # Custom React hooklar
│   │   ├── useApi.ts       # API hook
│   │   ├── useDebouncedSearch.ts # Qidiruv hook
│   │   └── useModal.ts     # Modal hook
│   ├── pages/              # Sahifalar
│   │   ├── HomePage.tsx    # Bosh sahifa
│   │   └── ProductDetailPage.tsx # Mahsulot detali
│   ├── services/           # API xizmatlari
│   │   └── api.ts          # API klienti
│   ├── styles/             # Stillar
│   │   └── tokens.ts       # Dizayn tokenlari
│   ├── types/              # TypeScript tiplari
│   │   └── api.ts          # API tiplari
│   ├── utils/              # Yordamchi funksiyalar
│   │   └── index.ts        # Utility funksiyalar
│   ├── App.tsx             # Asosiy komponent
│   ├── main.tsx            # Kirish nuqtasi
│   └── index.css           # Global stillar
├── tailwind.config.ts      # Tailwind konfiguratsiyasi
├── vite.config.ts          # Vite konfiguratsiyasi
└── package.json            # Loyiha ma'lumotlari
```

## 🎨 Dizayn tizimi

### Ranglar
- **Primary**: `#16A34A` (Yashil)
- **Accent**: `#FF6B6B` (Koral)
- **Neutral**: `#111827`, `#6B7280`, `#F3F4F6`
- **Success**: `#10B981`
- **Error**: `#EF4444`
- **Warning**: `#F59E0B`

### Tipografiya
- **Font**: Inter, system-ui
- **Sarlavhalar**: 600-700 weight
- **Matn**: 400-500 weight

### Masofalar
- **Base**: 8px
- **Container**: 1280px max-width
- **Border radius**: 2xl (16px)

## 🧩 Komponentlar

### Button
```tsx
<Button variant="primary" size="md" loading={false}>
  Tugma matni
</Button>
```

**Variantlar**: `primary`, `secondary`, `outline`
**O'lchamlar**: `sm`, `md`, `lg`

### ProductCard
```tsx
<ProductCard
  image="image-url"
  name="Mahsulot nomi"
  price={50000}
  discountPercent={10}
  isTrending={true}
  onBuyClick={() => {}}
/>
```

### Carousel
```tsx
<Carousel autoplay={true} autoplayInterval={4000}>
  {items.map(item => <div key={item.id}>{item}</div>)}
</Carousel>
```

### Modal
```tsx
<Modal isOpen={isOpen} onClose={onClose} title="Sarlavha">
  Modal mazmuni
</Modal>
```

### StatCard
```tsx
<StatCard
  icon={<Icon />}
  label="Statistika"
  value={1234}
  suffix="+"
/>
```

### Toast
```tsx
<ToastContainer toasts={toasts} onClose={removeToast} />
```

## 🔌 API integratsiyasi

Frontend FastAPI backend bilan integratsiya qilingan:

- **Base URL**: `http://localhost:8000/api/v1`
- **Endpoints**: `/home/`, `/plants/`, `/orders/`, `/shops/`
- **TypeScript**: OpenAPI dan avtomatik generatsiya

## 📱 Responsive dizayn

- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+
- **Large**: 1280px+

## ♿ Accessibility

- Keyboard navigation
- ARIA labels va roles
- Focus management
- Color contrast
- Screen reader support

## 🚀 Performance

- Code splitting
- Lazy loading images
- Optimized bundle
- Framer Motion animations
- Debounced search

## 🛠️ Development

### Scripts
```bash
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview build
npm run lint         # ESLint check
```

### Environment variables
```env
VITE_API_BASE=http://localhost:8000/api/v1
```

## 📦 Build va Deploy

### Production build
```bash
npm run build
```

### Netlify deploy
```bash
npm run build
# dist/ papkasini Netlify ga yuklang
```

### Vercel deploy
```bash
npm run build
# Vercel CLI yoki GitHub integration orqali
```

## 🧪 Testing

```bash
npm run test         # Unit tests
npm run test:e2e     # E2E tests
```

## 📝 Keyingi qadamlar

- [ ] Authentication
- [ ] User profile
- [ ] Shopping cart
- [ ] Payment integration
- [ ] Admin panel
- [ ] PWA features
- [ ] Analytics
- [ ] SEO optimization

## 🤝 Contributing

1. Fork qiling
2. Feature branch yarating
3. O'zgarishlarni commit qiling
4. Pull request yuboring

## 📄 License

MIT License
