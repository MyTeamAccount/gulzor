import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBagIcon, 
  UserGroupIcon, 
  StarIcon,
  MapPinIcon 
} from '@heroicons/react/24/outline';
import { 
  Button, 
  ProductCard, 
  Carousel, 
  HorizontalScrollCarousel, 
  StatCard, 
  Card 
} from '../components';
import { useApi } from '../hooks/useApi';
import { HomeResponse } from '../types/api';
import { getImageUrl } from '../utils/imageUtils';

export const HomePage: React.FC = () => {
  const { data: homeData, loading, error, refetch, clearCache } = useApi<HomeResponse>('/home/');
  const navigate = useNavigate();

  // Clear cache when component mounts (for fresh data)
  useEffect(() => {
    // Clear cache every 5 minutes to ensure fresh images
    const interval = setInterval(() => {
      clearCache();
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, [clearCache]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Ma'lumotlar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (error || !homeData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Xatolik yuz berdi</h2>
          <p className="text-gray-600 mb-4">Ma'lumotlarni yuklashda muammo bor</p>
          <div className="space-x-4">
            <Button onClick={() => refetch()}>
              Qayta urinish
            </Button>
            <Button variant="outline" onClick={() => clearCache()}>
              Cache tozalash
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-50 via-green-50 to-pink-50 py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-100/20 to-pink-100/20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left space-y-6"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight">
                Tabiatni uyingizga<br />
                <span className="text-green-600">olib keling</span>
              </h1>
              
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Yangi trenddagi o'simliklarni hozir buyurtma bering va uyingizni yashil qiling
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-4 bg-green-600 hover:bg-green-700 border-green-600 hover:border-green-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  onClick={() => navigate('/plants/3')}
                >
                  Hozir buyurtma bering
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-4 border-green-600 text-green-600 hover:bg-green-50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  onClick={() => navigate('/products')}
                >
                  Mahsulotlarni ko'rish
                </Button>
              </div>
              
              <p className="text-sm text-gray-500 font-medium">
                ✨ Tanlangan mahsulotlarda bepul yetkazib berish
              </p>
            </motion.div>
            
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative order-first lg:order-last flex justify-center lg:justify-end"
            >
              {homeData.trending.length > 0 && (
                <div className="relative group">
                  {/* Main product image with decorative elements */}
                  <div className="relative">
                    <img
                      src={getImageUrl(
                        homeData.trending.find(p => p.id === 3)?.cover_image
                      )}
                      alt={homeData.trending[0].name}
                      className="w-80 h-96 sm:w-96 sm:h-[28rem] lg:w-[28rem] lg:h-[32rem] object-cover rounded-2xl shadow-2xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500"
                      loading="lazy"
                    />
                    
                    {/* Decorative elements */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-100 rounded-full opacity-60 animate-pulse"></div>
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-pink-100 rounded-full opacity-40 animate-pulse delay-1000"></div>
                    
                    {/* Floating badge */}
                    <div className="absolute -top-2 -left-2 bg-white rounded-full p-2 shadow-lg">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <img
                          src="/favicon.png"
                          alt="Gulzor logo"
                          className="w-8 h-8 object-contain rounded-full"
                        />
                      </div>
                    </div>
                    
                    {/* Price tag */}
                    <div className="absolute top-8 -right-4 bg-white rounded-lg p-3 shadow-lg transform rotate-12">
                      <div className="text-center">
                        <div className="text-xs text-gray-500 line-through">165,000 so'm</div>
                        <div className="text-lg font-bold text-green-600">132,000 so'm</div>
                        <div className="text-xs text-gray-500">Ayol Baxti guli</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-1/2 -left-8 transform -translate-y-1/2">
                    <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-2xl">🌿</span>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-8 -right-8">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-xl">💚</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
        
        {/* Bottom wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16">
            <path 
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
              opacity=".25" 
              className="fill-green-100"
            ></path>
            <path 
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
              opacity=".5" 
              className="fill-green-200"
            ></path>
            <path 
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" 
              className="fill-white"
            ></path>
          </svg>
        </div>
      </section>

      {/* Products Carousel */}
      <section id="products-section" className="py-12 sm:py-16 pb-16 sm:pb-20">
        <div className="container mx-8 px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Trenddagi mahsulotlar
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto px-4">
              Eng ko'p sotiladigan va sevimli o'simliklarimizni tanlang
            </p>
          </motion.div>

          <div className="relative">
            <Carousel 
              autoplay={true} 
              autoplayInterval={5000} 
              className="h-auto min-h-[540px] sm:min-h-[500px] lg:min-h-[550px]"
              cardsPerSlide={{ mobile: 1, tablet: 2, desktop: 3 }}
            >
              {homeData.carousel.map((plant) => (
                <ProductCard
                  key={plant.id}
                  image={plant.cover_image}
                  name={plant.name}
                  price={plant.price}
                  discountPercent={plant.discount_percent}
                  isTrending={plant.is_trending}
                  onClick={() => navigate(`/plants/${plant.id}`)}
                  onBuyClick={() => navigate(`/plants/${plant.id}`)}
                />
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Bizning natijalar
            </h2>
            <p className="text-gray-600">
              Mijozlarimizning ishonchi va muvaffaqiyatimiz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {homeData.top_stats.map((stat, index) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <StatCard
                  icon={
                    stat.key === 'total_orders' ? (
                      <ShoppingBagIcon className="w-6 h-6" />
                    ) : stat.key === 'happy_customers' ? (
                      <UserGroupIcon className="w-6 h-6" />
                    ) : (
                      <StarIcon className="w-6 h-6" />
                    )
                  }
                  label={stat.label}
                  value={stat.value}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shops Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Bizning do'konlar
            </h2>
            <p className="text-gray-600">
              Toshkent bo'ylab joylashgan do'konlarimiz
            </p>
          </motion.div>

          <HorizontalScrollCarousel className="pb-4">
            {homeData.shops.map((shop) => (
              <Card key={shop.id} className="w-72 sm:w-80 flex-shrink-0">
                <div className="relative h-40 sm:h-48">
                  <img
                    src={getImageUrl(shop.cover_image)}
                    alt={shop.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    {shop.name}
                  </h3>
                  <div className="flex items-center text-gray-600">
                    <MapPinIcon className="w-4 h-4 mr-2" />
                    <span className="text-sm sm:text-base">{shop.location_text}</span>
                  </div>
                </div>
              </Card>
            ))}
          </HorizontalScrollCarousel>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              O'simlik parvarishlash bo'yicha maslahatlar
            </h2>
            <p className="text-gray-600">
              O'simliklaringizni sog'lom saqlash uchun foydali maslahatlar
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: '🌱',
                title: 'Suv berish',
                description: 'O\'simlik turiga qarab suv bering. Ko\'p o\'simliklar xavfsizroq bo\'lishi uchun kamroq suv berishni afzal ko\'radi.',
              },
              {
                icon: '☀️',
                title: 'Yorug\'lik',
                description: 'Har bir o\'simlik o\'ziga xos yorug\'lik talab qiladi. O\'simliklaringizni to\'g\'ri joyga joylashtiring.',
              },
              {
                icon: '🌡️',
                title: 'Harorat',
                description: 'O\'simliklaringiz uchun qulay haroratni saqlang. Ko\'p o\'simliklar 18-24°C oralig\'ida yaxshi o\'sadi.',
              },
            ].map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-4 sm:p-6 h-full">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{tip.icon}</div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2 sm:mb-3">
                    {tip.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {tip.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 text-white pt-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="flex items-center space-x-3 mb-6">
                <img 
                  src="/logo_gulzor.jpg" 
                  alt="Gulzor Logo" 
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-2xl font-bold text-white">Gulzor</h3>
                  <p className="text-green-300 text-sm">O'simliklar do'koni</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Tabiatni uyingizga olib kelish uchun eng yaxshi o'simliklar va xizmatlar. 
                Sog'lom va chiroyli uy uchun biz bilan bog'laning.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors duration-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors duration-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors duration-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors duration-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-semibold mb-6 text-green-300">Tezkor havolalar</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Bosh sahifa
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Mahsulotlar
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Yangiliklar
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Biz haqida
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Aloqa
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-semibold mb-6 text-green-300">Xizmatlar</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Bepul yetkazib berish
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    O'simlik parvarishlash
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Konsultatsiya
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Garantiya
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-green-300 transition-colors duration-300 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    24/7 qo'llab-quvvatlash
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-semibold mb-6 text-green-300">Aloqa ma'lumotlari</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm">Toshkent shahri, Shayhontohur tumani</p>
                    <p className="text-gray-400 text-xs">O'zbekiston</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm">+998 90 123 45 67</p>
                    <p className="text-gray-400 text-xs">Dushanba - Shanba: 9:00 - 18:00</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm">info@gulzor.uz</p>
                    <p className="text-gray-400 text-xs">24 soat ichida javob</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Newsletter Section */}  
        <div className="border-t border-gray-700 mt-5 pt-5">
          <div className="container mx-auto px-4 py-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h3 className="text-2xl font-bold text-white mb-4">Yangiliklar va takliflar</h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Yangi mahsulotlar, chegirmalar va foydali maslahatlar uchun obuna bo'ling
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Email manzilingiz"
                  className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                />
                <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-300 transform hover:scale-105">
                  Obuna bo'lish
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 bg-gray-900 mt-10">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-gray-400 text-sm"
              >
                © 2024 Gulzor. Barcha huquqlar himoyalangan.
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex space-x-6 text-sm"
              >
                <a href="#" className="text-gray-400 hover:text-green-300 transition-colors duration-300">
                  Maxfiylik siyosati
                </a>
                <a href="#" className="text-gray-400 hover:text-green-300 transition-colors duration-300">
                  Foydalanish shartlari
                </a>
                <a href="#" className="text-gray-400 hover:text-green-300 transition-colors duration-300">
                  Cookie siyosati
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};


