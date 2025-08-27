import React from 'react';
import { motion } from 'framer-motion';
import { FireIcon } from '@heroicons/react/24/outline';
import { Button } from './Button';
import { CachedImage } from './CachedImage';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hover = true,
}) => {
  const baseClasses = 'bg-white rounded-2xl shadow-lg overflow-hidden';
  const hoverClasses = hover ? 'cursor-pointer transition-all duration-200 hover:shadow-xl' : '';
  const classes = `${baseClasses} ${hoverClasses} ${className}`;

  const Component = onClick ? motion.div : 'div';
  const motionProps = onClick ? {
    whileHover: { y: -4 },
    whileTap: { scale: 0.98 },
    onClick,
  } : {};

  return (
    <Component className={classes} {...motionProps}>
      {children}
    </Component>
  );
};

interface ProductCardProps {
  image: string;
  name: string;
  price: number;
  discountPercent?: number;
  isTrending?: boolean;
  onClick?: () => void;
  onBuyClick?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  image,
  name,
  price,
  discountPercent = 0,
  isTrending = false,
  onClick,
  onBuyClick,
}) => {
  const finalPrice = discountPercent > 0 ? price * (1 - discountPercent / 100) : price;

  return (
    <Card onClick={onClick} className="group h-full flex flex-col max-w-xs mx-auto">
      <div className="relative flex-shrink-0">
        <CachedImage
          src={image}
          alt={name}
          className="w-full h-46 max-h-[370px] sm:h-44 lg:h-64 xl:h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {isTrending && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <FireIcon className="w-3 h-3" />
            <span className="hidden sm:inline">Trending</span>
          </div>
        )}
        {discountPercent > 0 && (
          <div className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            -{discountPercent}%
          </div>
        )}
      </div>
      
      <div className="p-3 sm:p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-gray-900 mb-2 sm:mb-3 line-clamp-2 text-sm sm:text-base lg:text-lg leading-tight flex-shrink-0">{name}</h3>
        
        <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4 flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
            <div className="flex items-center gap-1 sm:gap-2">
              {discountPercent > 0 ? (
                <>
                  <span className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-primary-500">
                    {finalPrice.toLocaleString()} so'm
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500 line-through">
                    {price.toLocaleString()} so'm
                  </span>
                </>
              ) : (
                <span className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-primary-500">
                  {price.toLocaleString()} so'm
                </span>
              )}
            </div>
            {discountPercent > 0 && (
              <div className="text-xs text-gray-500">
                {discountPercent}% tejaysiz
              </div>
            )}
          </div>
        </div>
        
        <Button
          variant="primary"
          size="sm"
          className="w-full hover:scale-105 transition-transform text-xs sm:text-sm lg:text-base py-2 sm:py-2.5 mt-auto"
          onClick={(e) => {
            e.stopPropagation();
            onBuyClick?.();
          }}
        >
          Sotib olish
        </Button>
      </div>
    </Card>
  );
};
