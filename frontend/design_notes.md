# Gulzor Plant Marketplace - Design Notes

## 🎨 Dizayn falsafasi

Gulzor Plant Marketplace - bu tabiat va zamonaviy dizaynni birlashtiruvchi, foydalanuvchi uchun qulay va chiroyli platforma. Dizayn tabiatning tinchligi va o'simliklarning yashil ranglariga asoslangan.

## 🌈 Rang palitrasi

### Asosiy ranglar
- **Primary Green** (`#16A34A`): O'simliklar va tabiatni ifodalaydi, ishonch va o'sishni anglatadi
- **Accent Coral** (`#FF6B6B`): Issiqlik va qiziqishni qo'shadi, CTA elementlarda ishlatiladi

### Neytral ranglar
- **Dark Gray** (`#111827`): Asosiy matn uchun
- **Medium Gray** (`#6B7280`): Ikkilamchi matn uchun  
- **Light Gray** (`#F3F4F6`): Fon va chegaralar uchun

### Status ranglar
- **Success** (`#10B981`): Muvaffaqiyatli amallar
- **Error** (`#EF4444`): Xatoliklar va ogohlantirishlar
- **Warning** (`#F59E0B`): Ehtiyotkorlik

## 📐 Masofalar va o'lchamlar

### Base spacing (8px grid)
- `space-1`: 4px
- `space-2`: 8px
- `space-3`: 12px
- `space-4`: 16px
- `space-6`: 24px
- `space-8`: 32px
- `space-12`: 48px
- `space-16`: 64px
- `space-20`: 80px

### Border radius
- `rounded-lg`: 8px (kichik elementlar)
- `rounded-xl`: 12px (o'rta elementlar)
- `rounded-2xl`: 16px (katta elementlar, kartalar)

### Container
- **Max width**: 1280px
- **Padding**: 16px (mobile), 24px (tablet), 32px (desktop)

## 🔤 Tipografiya

### Font family
```css
font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Font weights
- **Light**: 300 (yordamchi matn)
- **Regular**: 400 (asosiy matn)
- **Medium**: 500 (muhim matn)
- **Semibold**: 600 (sarlavhalar)
- **Bold**: 700 (asosiy sarlavhalar)

### Font sizes
- **Display**: 48px/60px (hero sarlavhalar)
- **H1**: 36px/40px (sahifa sarlavhalari)
- **H2**: 30px/36px (bo'lim sarlavhalari)
- **H3**: 24px/32px (kichik sarlavhalar)
- **Body**: 16px/24px (asosiy matn)
- **Small**: 14px/20px (yordamchi matn)
- **Caption**: 12px/16px (kichik matn)

## 🎭 Komponentlar dizayni

### Button
- **Height**: 44px (touch-friendly)
- **Border radius**: 16px (rounded-2xl)
- **Padding**: 16px 24px
- **Shadow**: 0 4px 6px rgba(0,0,0,0.1)
- **Hover**: scale 1.02, shadow 0 8px 25px rgba(0,0,0,0.15)

### Card
- **Background**: White
- **Border radius**: 16px
- **Shadow**: 0 4px 6px rgba(0,0,0,0.07)
- **Hover**: shadow 0 10px 25px rgba(0,0,0,0.1), translateY(-4px)

### Product Card
- **Image aspect ratio**: 4:3
- **Image height**: 192px (h-48)
- **Content padding**: 16px
- **Badge position**: top-left (trending), top-right (discount)

### Modal
- **Background overlay**: rgba(0,0,0,0.5)
- **Border radius**: 16px
- **Max height**: 90vh
- **Animation**: scale + fade

## 🎬 Animatsiyalar

### Framer Motion
- **Duration**: 0.2s - 0.6s
- **Easing**: ease-out (entrance), ease-in (exit)
- **Scale**: 1.02 (hover), 0.98 (active)

### Micro-interactions
- **Button hover**: scale 1.02
- **Card hover**: translateY(-4px)
- **Image hover**: scale 1.05
- **Modal entrance**: scale 0.95 → 1.0

## 📱 Responsive breakpoints

```css
/* Mobile first approach */
/* Base styles for mobile */

/* Tablet */
@media (min-width: 768px) {
  /* Tablet specific styles */
}

/* Desktop */
@media (min-width: 1024px) {
  /* Desktop specific styles */
}

/* Large screens */
@media (min-width: 1280px) {
  /* Large screen styles */
}
```

### Grid systems
- **Mobile**: 1 column
- **Tablet**: 2 columns
- **Desktop**: 3-4 columns
- **Large**: 4+ columns

## 🎯 UX patterns

### Hero section
- **Background**: Gradient (primary-50 to accent-50)
- **Layout**: 2-column grid (desktop), stacked (mobile)
- **CTA**: Primary button + secondary link
- **Image**: Large, rounded, with subtle shadow

### Product carousel
- **Autoplay**: 4 seconds
- **Pause on hover**: Yes
- **Navigation**: Arrows + dots
- **Swipe support**: Mobile

### Stats section
- **Animation**: Count-up on scroll
- **Layout**: 3-column grid
- **Icons**: Heroicons outline style
- **Background**: White section

### Shop cards
- **Layout**: Horizontal scroll
- **Image**: Cover image + location
- **Interaction**: Clickable cards

## ♿ Accessibility

### Color contrast
- **Text on white**: 4.5:1 minimum
- **Large text**: 3:1 minimum
- **Interactive elements**: 3:1 minimum

### Focus states
- **Outline**: 2px solid primary-500
- **Offset**: 2px
- **Visible**: Always

### Keyboard navigation
- **Tab order**: Logical flow
- **Skip links**: Available
- **Escape key**: Modal close

### Screen readers
- **ARIA labels**: All interactive elements
- **Live regions**: Toast notifications
- **Roles**: Proper semantic roles

## 🎨 Visual hierarchy

### Information architecture
1. **Primary**: Hero CTA, main navigation
2. **Secondary**: Section headings, product names
3. **Tertiary**: Descriptions, metadata
4. **Quaternary**: Captions, helper text

### Visual weight
- **Heavy**: Primary buttons, main headings
- **Medium**: Secondary buttons, product cards
- **Light**: Links, small text
- **Subtle**: Borders, dividers

## 🌟 Brand elements

### Logo
- **Typeface**: Inter Bold
- **Color**: Primary green
- **Size**: Responsive scaling

### Icons
- **Style**: Heroicons outline
- **Size**: 20px (small), 24px (medium), 32px (large)
- **Color**: Inherit from parent

### Photography
- **Style**: Natural, bright, clean
- **Aspect ratios**: 4:3 (products), 16:9 (hero)
- **Quality**: High resolution, optimized

## 📊 Performance considerations

### Images
- **Format**: WebP with fallback
- **Lazy loading**: All images
- **Responsive**: srcset for different sizes
- **Optimization**: Compressed, proper dimensions

### Animations
- **GPU acceleration**: transform, opacity
- **Reduced motion**: Respect user preferences
- **Performance**: 60fps target

### Bundle size
- **Code splitting**: Route-based
- **Tree shaking**: Unused code removal
- **Compression**: Gzip/Brotli

## 🔄 Design system evolution

### Version 1.0
- Basic component library
- Responsive design
- Accessibility compliance

### Future versions
- Dark mode support
- Advanced animations
- PWA features
- Advanced theming
