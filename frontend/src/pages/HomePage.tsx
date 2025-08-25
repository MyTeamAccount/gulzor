import React from 'react';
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

export const HomePage: React.FC = () => {
  const { data: homeData, loading, error } = useApi<HomeResponse>('/home/');
  const navigate = useNavigate();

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
          <Button onClick={() => window.location.reload()}>
            Qayta urinish
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-accent-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Tabiatni uyingizga olib keling
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Yangi trenddagi o'simliklarni hozir buyurtma bering va uyingizni yashil qiling
              </p>
                             <div className="flex flex-col sm:flex-row gap-4">
                 <Button 
                   size="lg" 
                   className="text-lg px-8 py-4"
                   onClick={() => {
                     // Scroll to products section
                     const productsSection = document.querySelector('#products-section');
                     if (productsSection) {
                       productsSection.scrollIntoView({ behavior: 'smooth' });
                     }
                   }}
                 >
                   Hozir buyurtma bering
                 </Button>
                                   <Button 
                    variant="outline" 
                    size="lg" 
                    className="text-lg px-8 py-4"
                    onClick={() => navigate('/products')}
                  >
                    Mahsulotlarni ko'rish
                  </Button>
               </div>
              <p className="text-sm text-gray-500 mt-4">
                Tanlangan mahsulotlarda bepul yetkazib berish
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {homeData.trending.length > 0 && (
                <div className="relative">
                  <img
                    src={homeData.trending[0].cover_image || '/placeholder-plant.jpg'}
                    alt={homeData.trending[0].name}
                    className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Carousel */}
      <section id="products-section" className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Trenddagi mahsulotlar
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Eng ko'p sotiladigan va sevimli o'simliklarimizni tanlang
            </p>
          </motion.div>

          <Carousel autoplay={true} autoplayInterval={4000} className="h-96">
            {homeData.carousel.map((plant) => (
              <div key={plant.id} className="px-4">
                                 <ProductCard
                   image={plant.cover_image}
                   name={plant.name}
                   price={plant.price}
                   discountPercent={plant.discount_percent}
                   isTrending={plant.is_trending}
                   onClick={() => navigate(`/plants/${plant.id}`)}
                   onBuyClick={() => navigate(`/plants/${plant.id}`)}
                 />
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Bizning natijalar
            </h2>
            <p className="text-gray-600">
              Mijozlarimizning ishonchi va muvaffaqiyatimiz
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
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
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Bizning do'konlar
            </h2>
            <p className="text-gray-600">
              Toshkent bo'ylab joylashgan do'konlarimiz
            </p>
          </motion.div>

          <HorizontalScrollCarousel className="pb-4">
            {homeData.shops.map((shop) => (
              <Card key={shop.id} className="w-80 flex-shrink-0">
                <div className="relative h-48">
                  <img
                    src={shop.cover_image || '/placeholder-shop.jpg'}
                    alt={shop.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">
                    {shop.name}
                  </h3>
                  <div className="flex items-center text-gray-600">
                    <MapPinIcon className="w-4 h-4 mr-2" />
                    <span>{shop.location_text}</span>
                  </div>
                </div>
              </Card>
            ))}
          </HorizontalScrollCarousel>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              O'simlik parvarishlash bo'yicha maslahatlar
            </h2>
            <p className="text-gray-600">
              O'simliklaringizni sog'lom saqlash uchun foydali maslahatlar
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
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
                <Card className="text-center p-6 h-full">
                  <div className="text-4xl mb-4">{tip.icon}</div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-3">
                    {tip.title}
                  </h3>
                  <p className="text-gray-600">
                    {tip.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};


