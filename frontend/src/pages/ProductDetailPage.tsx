import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Button, 
  ImageGallery, 
  Modal,
  Toast,
  ToastContainer,
  ToastType 
} from '../components';
import { api } from '../services/api';
import { PlantDetailResponse, OrderCreate } from '../types/api';
import { calcDiscount, calcFinalPrice, formatPrice } from '../utils/priceFormat';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [plant, setPlant] = useState<PlantDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderLoading, setOrderLoading] = useState(false);
  const [toasts, setToasts] = useState<Array<{
    id: string;
    type: ToastType;
    title: string;
    message?: string;
    duration?: number;
  }>>([]);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  });

  useEffect(() => {
    const fetchPlant = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        setError(null);
        const data = await api.getPlantDetail(parseInt(id));
        setPlant(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Plant not found');
      } finally {
        setLoading(false);
      }
    };

    fetchPlant();
  }, [id]);

  const addToast = (type: ToastType, title: string, message?: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, title, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!plant) return;

    setOrderLoading(true);
    
    try {
      const orderData: OrderCreate = {
        user: {
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
        },
        items: [
          {
            plant_id: plant.id,
            quantity: 1,
          },
        ],
      };

      const result = await api.createOrder(orderData);
      
      addToast('success', 'Buyurtma qabul qilindi!', `Buyurtma raqami: ${result.order_id}`);
      setIsModalOpen(false);
      
      // Reset form
      setFormData({ name: '', phone: '', address: '' });
      
    } catch (err) {
      addToast('error', 'Xatolik yuz berdi', err instanceof Error ? err.message : 'Buyurtma yuborishda muammo bor');
    } finally {
      setOrderLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Mahsulot yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (error || !plant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">O'simlik topilmadi</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={() => navigate('/products')}>
            Mahsulotlarga qaytish
          </Button>
        </div>
      </div>
    );
  }

  const finalPrice = calcFinalPrice(plant.price, plant.discount_percent);
  const discountAmount = calcDiscount(plant.price, plant.discount_percent);

  return (
    <div className="min-h-screen py-6 sm:py-8">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <ImageGallery
              images={plant.images.map(img => img.url)}
              alt={plant.name}
            />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 sm:space-y-6 order-1 lg:order-2"
          >
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                {plant.name}
              </h1>
              {plant.is_trending && (
                <span className="inline-block bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                  Trending
                </span>
              )}
            </div>

            {/* Price Block */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
              <div className="space-y-4">
                <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                  {plant.discount_percent > 0 ? (
                    <>
                      <span className="text-2xl sm:text-3xl font-bold text-primary-500">
                        {formatPrice(finalPrice)}
                      </span>
                      <span className="text-lg sm:text-xl text-gray-500 line-through">
                        {formatPrice(plant.price)}
                      </span>
                      <span className="bg-error-500 text-white px-2 py-1 rounded-lg text-sm font-medium">
                        -{plant.discount_percent}%
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl sm:text-3xl font-bold text-primary-500">
                      {formatPrice(plant.price)}
                    </span>
                  )}
                </div>

                {plant.discount_percent > 0 && (
                  <div className="text-sm text-gray-600">
                    Siz {formatPrice(discountAmount)} tejaysiz!
                  </div>
                )}

                <Button
                  size="lg"
                  className="w-full text-base sm:text-lg"
                  onClick={() => setIsModalOpen(true)}
                >
                  Sotib olish
                </Button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Tavsif
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {plant.description}
              </p>
            </div>

            {/* Category */}
            {plant.category && (
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                  Kategoriya
                </h3>
                <span className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                  {plant.category.name}
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Buy Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Buyurtma berish"
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Ism *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm sm:text-base"
              placeholder="Ismingizni kiriting"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Telefon raqam *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm sm:text-base"
              placeholder="+998 90 123 45 67"
            />
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
              Manzil *
            </label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              required
              rows={3}
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm sm:text-base"
              placeholder="To'liq manzilni kiriting"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="flex-1"
            >
              Bekor qilish
            </Button>
            <Button
              type="submit"
              loading={orderLoading}
              className="flex-1"
            >
              Tasdiqlash
            </Button>
          </div>
        </form>
      </Modal>

      {/* Toast Container */}
      <ToastContainer 
        toasts={toasts.map(toast => ({ ...toast, onClose: removeToast }))} 
        onClose={removeToast} 
      />
    </div>
  );
};
