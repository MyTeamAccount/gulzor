import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  SparklesIcon,
  FireIcon,
  StarIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';
import { 
  Button, 
  ProductCard, 
  Card 
} from '../components';
import { api } from '../services/api';
import { PlantResponse } from '../types/api';

interface FilterState {
  search: string;
  category: number | null;
  isTrending: boolean | null;
  sortBy: 'name' | 'price_asc' | 'price_desc' | 'newest' | null;
  priceRange: [number, number];
}

export const ProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const [plants, setPlants] = useState<PlantResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: null,
    isTrending: null,
    sortBy: null,
    priceRange: [0, 1000000]
  });

  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);

    return () => clearTimeout(timer);
  }, [filters.search]);

  // Fetch plants
  useEffect(() => {
    const fetchPlants = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const params: any = {
          search: debouncedSearch || undefined,
          page: 0,
          size: 50
        };

        if (filters.category) {
          params.category = filters.category;
        }

        if (filters.isTrending !== null) {
          params.is_trending = filters.isTrending;
        }

        if (filters.sortBy) {
          params.sort = filters.sortBy;
        }

        const response = await api.getPlants(params);
        setPlants(response.content);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ma\'lumotlarni yuklashda muammo bor');
      } finally {
        setLoading(false);
      }
    };

    fetchPlants();
  }, [debouncedSearch, filters.category, filters.isTrending, filters.sortBy]);

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: null,
      isTrending: null,
      sortBy: null,
      priceRange: [0, 1000000]
    });
  };

  const sortOptions = [
    { value: 'name', label: 'Nomi bo\'yicha' },
    { value: 'price_asc', label: 'Narxi: pastdan yuqoriga' },
    { value: 'price_desc', label: 'Narxi: yuqoridan pastga' },
    { value: 'newest', label: 'Yangi mahsulotlar' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Mahsulotlar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Xatolik yuz berdi</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>
            Qayta urinish
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Bizning mahsulotlar
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tabiatning eng chiroyli o'simliklarini tanlang va uyingizni yashil qiling
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="flex-1 w-full lg:w-auto">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="O'simlik nomini qidiring..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filter Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <FunnelIcon className="w-5 h-5" />
              Filtrlar
            </Button>

            {/* Sort */}
            <select
              value={filters.sortBy || ''}
              onChange={(e) => handleFilterChange('sortBy', e.target.value || null)}
              className="px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Saralash</option>
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 p-6 bg-gray-50 rounded-2xl"
            >
              <div className="grid md:grid-cols-3 gap-6">
                {/* Trending Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trenddagi mahsulotlar
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="trending"
                        checked={filters.isTrending === true}
                        onChange={() => handleFilterChange('isTrending', true)}
                        className="mr-2"
                      />
                      <FireIcon className="w-4 h-4 text-orange-500 mr-2" />
                      Faqat trenddagi
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="trending"
                        checked={filters.isTrending === false}
                        onChange={() => handleFilterChange('isTrending', false)}
                        className="mr-2"
                      />
                      Barcha mahsulotlar
                    </label>
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Narx oralig'i
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.priceRange[0]}
                      onChange={(e) => handleFilterChange('priceRange', [parseInt(e.target.value) || 0, filters.priceRange[1]])}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                    <span className="flex items-center text-gray-500">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.priceRange[1]}
                      onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value) || 1000000])}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>

                {/* Clear Filters */}
                <div className="flex items-end">
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="w-full"
                  >
                    Filtrlarni tozalash
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Results Count */}
          <div className="flex justify-between items-center mb-8">
            <p className="text-gray-600">
              {plants.length} ta mahsulot topildi
            </p>
            {filters.search && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MagnifyingGlassIcon className="w-4 h-4" />
                "{filters.search}" uchun natijalar
              </div>
            )}
          </div>

          {/* Products Grid */}
          {plants.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {plants.map((plant, index) => (
                <motion.div
                  key={plant.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <ProductCard
                    image={plant.cover_image || '/placeholder-plant.jpg'}
                    name={plant.name}
                    price={plant.price}
                    discountPercent={plant.discount_percent}
                    isTrending={plant.is_trending}
                    onClick={() => navigate(`/plants/${plant.id}`)}
                    onBuyClick={() => navigate(`/plants/${plant.id}`)}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MagnifyingGlassIcon className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Mahsulot topilmadi
                </h3>
                <p className="text-gray-600 mb-6">
                  Qidiruv natijalariga mos mahsulot topilmadi. Boshqa kalit so'zlar bilan urinib ko'ring.
                </p>
                <Button onClick={clearFilters}>
                  Filtrlarni tozalash
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};
