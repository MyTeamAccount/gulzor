import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  XMarkIcon, 
  EyeIcon, 
  PaperAirplaneIcon,
  ClockIcon,
  CheckCircleIcon,
  TruckIcon,
  HomeIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { 
  Button, 
  Card, 
  Toast,
  ToastContainer,
  ToastType,
  LoginModal
} from '../components';
import { useAuth } from '../contexts/AuthContext';
import { useApi } from '../hooks/useApi';
import { OrderListResponse } from '../types/api';
import { getImageUrl } from '../utils/imageUtils';
import { formatPrice } from '../utils/priceFormat';

const statusConfig = {
  PENDING: {
    label: 'Kutilmoqda',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: ClockIcon,
  },
  CONFIRMED: {
    label: 'Tasdiqlangan',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: CheckCircleIcon,
  },
  IN_PROGRESS: {
    label: 'Tayyorlanmoqda',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    icon: TruckIcon,
  },
  DELIVERED: {
    label: 'Yetkazilgan',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: HomeIcon,
  },
};

export const OrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [toasts, setToasts] = useState<Array<{
    id: string;
    type: ToastType;
    title: string;
    message?: string;
  }>>([]);

  // Get orders with authentication
  const { data: ordersData, loading, error, refetch } = useApi<OrderListResponse>('/orders/');

  // Debug authentication state
  console.log('Auth state:', { isAuthenticated, user, token: localStorage.getItem('auth_token') });

  const addToast = (type: ToastType, title: string, message?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setToasts(prev => [...prev, { id, type, title, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const openTelegramLink = (telegramLink: string) => {
    if (telegramLink) {
      window.open(telegramLink, '_blank');
    } else {
      addToast('error', 'Telegram havolasi mavjud emas');
    }
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setSelectedOrder(null);
  };

  const handleOrderClick = (order: any) => {
    setSelectedOrder(order);
    setIsSidebarOpen(true);
  };

  const handleLogout = () => {
    logout();
    addToast('success', 'Tizimdan chiqildi');
  };

  // If not authenticated, show simple message
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-6 gap-4 sm:gap-0">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Buyurtmalarim</h1>
                <p className="text-gray-600 mt-1">Sizning buyurtmalaringiz</p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:space-x-3">
                <Button onClick={() => navigate('/products')} variant="outline">
                  Yangi buyurtma
                </Button>
                <Button onClick={() => setIsLoginModalOpen(true)}>
                  <UserIcon className="w-5 h-5 mr-2" />
                  Kirish
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mt-10">
            <div className="text-8xl mb-6">📦</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Buyurtmalar mavjud emas</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Hali hech qanday buyurtma qilmagansiz. Birinchi buyurtmangizni berish uchun mahsulotlar sahifasiga o'ting.
            </p>
            <div className="space-x-4">
              <Button onClick={() => navigate('/products')} size="lg">
                Mahsulotlarni ko'rish
              </Button>
              <Button onClick={() => setIsLoginModalOpen(true)} variant="outline" size="lg">
                <UserIcon className="w-5 h-5 mr-2" />
                Kirish
              </Button>
            </div>
          </div>
        </div>

        {/* Login Modal */}
        <LoginModal 
          isOpen={isLoginModalOpen} 
          onClose={() => setIsLoginModalOpen(false)} 
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Buyurtmalaringiz yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (error || !ordersData) {
    const isAuthError = error?.includes('403') || error?.includes('401');
    
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Xatolik yuz berdi</h2>
          <p className="text-gray-600 mb-4">
            {isAuthError 
              ? 'Tizimga kirish kerak. Iltimos, qaytadan tizimga kiring.'
              : 'Buyurtmalarni yuklashda muammo bor'
            }
          </p>
          {isAuthError ? (
            <div className="space-x-4">
              <Button onClick={() => setIsLoginModalOpen(true)}>
                Tizimga kirish
              </Button>
              <Button onClick={() => navigate('/products')} variant="outline">
                Mahsulotlarni ko'rish
              </Button>
            </div>
          ) : (
            <Button onClick={() => refetch()}>
              Qayta urinish
            </Button>
          )}
        </div>
        
        {/* Login Modal for auth errors */}
        {isAuthError && (
          <LoginModal 
            isOpen={isLoginModalOpen} 
            onClose={() => setIsLoginModalOpen(false)} 
          />
        )}
      </div>
    );
  }

  const orders = ordersData.content;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Buyurtmalarim</h1>
              <p className="text-gray-600 mt-1">
                Xush kelibsiz, {user?.name}! Sizning buyurtmalaringiz
              </p>
            </div>
            <div className="flex flex-col gap-3 mt-4 md:mt-0 md:flex-row md:items-center md:space-x-3 md:gap-0">
              <Button onClick={() => navigate('/products')} variant="outline">
                Yangi buyurtma
              </Button>
              <Button onClick={handleLogout} variant="outline">
                Chiqish
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {orders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card 
                  className="p-4 cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-primary-200"
                  onClick={() => handleOrderClick(order)}
                >
                  {/* Order Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-primary-600">#{order.id}</span>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium border ${statusConfig[order.status as keyof typeof statusConfig]?.color || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                      {statusConfig[order.status as keyof typeof statusConfig]?.label || order.status}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-3 mb-4">
                    {order.items?.map((item: any, itemIndex: number) => (
                      <div key={itemIndex} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                          {item.plant?.cover_image ? (
                            <img 
                              src={getImageUrl(item.plant.cover_image)} 
                              alt={item.plant.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-gray-500 text-lg">🌿</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {item.plant?.name || `O'simlik #${item.plant_id}`}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatPrice(item.unit_price)} × {item.quantity} dona
                          </p>
                          {item.discount_percent > 0 && (
                            <p className="text-xs text-green-600 font-medium">
                              -{item.discount_percent}% chegirma
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer */}
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Jami:</span>
                      <span className="text-lg font-bold text-primary-600">
                        {formatPrice(order.total_amount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <CalendarIcon className="w-3 h-3" />
                        <span>{new Date(order.created_at).toLocaleDateString('uz-UZ')}</span>
                      </div>
                      <span>{new Date(order.created_at).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">📦</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Buyurtmalar mavjud emas</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Hali hech qanday buyurtma qilmagansiz. Birinchi buyurtmangizni berish uchun mahsulotlar sahifasiga o'ting.
            </p>
            <Button onClick={() => navigate('/products')} size="lg">
              Mahsulotlarni ko'rish
            </Button>
          </div>
        )}
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={closeSidebar}
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
            >
              {selectedOrder && (
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      Buyurtma #{selectedOrder.id}
                    </h2>
                    <button
                      onClick={closeSidebar}
                      className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      <XMarkIcon className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Status */}
                  <div className="mb-6">
                    <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium border ${statusConfig[selectedOrder.status as keyof typeof statusConfig]?.color || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                      {(() => {
                        const Icon = statusConfig[selectedOrder.status as keyof typeof statusConfig]?.icon || ClockIcon;
                        return <Icon className="w-4 h-4 mr-2" />;
                      })()}
                      {statusConfig[selectedOrder.status as keyof typeof statusConfig]?.label || selectedOrder.status}
                    </div>
                  </div>

                  {/* User Information */}
                  {selectedOrder.user && (
                    <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Buyurtmachi ma'lumotlari</h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-medium">
                              {selectedOrder.user.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{selectedOrder.user.name}</p>
                            <p className="text-sm text-gray-600">{selectedOrder.user.phone}</p>
                          </div>
                        </div>
                        {selectedOrder.user.address && (
                          <div className="text-sm text-gray-600 mt-2">
                            <span className="font-medium">Manzil:</span> {selectedOrder.user.address}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Order Details */}
                  <div className="space-y-6">
                    {/* Items */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Buyurtma mahsulotlari</h3>
                      <div className="space-y-4">
                        {selectedOrder.items?.map((item: any, index: number) => (
                          <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg border">
                            <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                              {item.plant?.cover_image ? (
                                <img 
                                  src={getImageUrl(item.plant.cover_image)} 
                                  alt={item.plant.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-gray-500 text-xl">🌿</span>
                              )}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{item.plant?.name || `O'simlik #${item.plant_id}`}</h4>
                              <p className="text-sm text-gray-600">
                                {formatPrice(item.unit_price)} × {item.quantity} dona
                              </p>
                              {item.discount_percent > 0 && (
                                <p className="text-xs text-green-600 font-medium">
                                  -{item.discount_percent}% chegirma
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-900">
                                {formatPrice((item.unit_price - (item.unit_price * item.discount_percent / 100)) * item.quantity)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-gray-50 rounded-lg p-4 border">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Buyurtma xulosasi</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Mahsulotlar:</span>
                          <span className="font-medium">{formatPrice(selectedOrder.total_amount + selectedOrder.discount_amount)}</span>
                        </div>
                        {selectedOrder.discount_amount > 0 && (
                          <div className="flex justify-between text-green-600">
                            <span>Chegirma:</span>
                            <span>-{formatPrice(selectedOrder.discount_amount)}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-gray-600">Yetkazib berish:</span>
                          <span className="font-medium">{selectedOrder.delivery_free ? 'Bepul' : formatPrice(selectedOrder.delivery_fee)}</span>
                        </div>
                        <div className="border-t border-gray-200 pt-2 flex justify-between">
                          <span className="font-semibold text-gray-900">Jami:</span>
                          <span className="font-bold text-lg text-primary-600">{formatPrice(selectedOrder.total_amount)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="text-center text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center justify-center space-x-2">
                        <CalendarIcon className="w-4 h-4" />
                        <span>
                          Buyurtma sanasi: {new Date(selectedOrder.created_at).toLocaleDateString('uz-UZ', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <Button
                        onClick={() => {
                          const firstItem = selectedOrder.items?.[0];
                          if (firstItem) {
                            navigate(`/plants/${firstItem.plant_id}`);
                            closeSidebar();
                          }
                        }}
                        className="w-full"
                        variant="outline"
                      >
                        <EyeIcon className="w-5 h-5 mr-2" />
                        Mahsulotni ko'rish
                      </Button>
                      
                      <Button
                        onClick={() => {
                          const telegramLink = `https://t.me/gulzor_support?text=Buyurtma #${selectedOrder.id} haqida savol`;
                          openTelegramLink(telegramLink);
                        }}
                        className="w-full bg-blue-600 hover:bg-blue-700 border-blue-600 hover:border-blue-700"
                      >
                        <PaperAirplaneIcon className="w-5 h-5 mr-2" />
                        Telegram orqali savol berish
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast Container */}
      <ToastContainer 
        toasts={toasts.map(toast => ({ ...toast, onClose: removeToast }))} 
        onClose={removeToast} 
      />
    </div>
  );
};
