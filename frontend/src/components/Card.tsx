import React from 'react';
import { motion } from 'framer-motion';
import { FireIcon } from '@heroicons/react/24/outline';
import { Button } from './Button';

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
    <Card onClick={onClick} className="group">
      <div className="relative">
        <img
          src={image || '/placeholder-plant.jpg'}
          alt={name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {isTrending && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <FireIcon className="w-3 h-3" />
            Trending
          </div>
        )}
        {discountPercent > 0 && (
          <div className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            -{discountPercent}%
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-3 line-clamp-2 text-lg">{name}</h3>
        
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {discountPercent > 0 ? (
                <>
                  <span className="text-xl font-bold text-primary-500">
                    {finalPrice.toLocaleString()} so'm
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    {price.toLocaleString()} so'm
                  </span>
                </>
              ) : (
                <span className="text-xl font-bold text-primary-500">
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
          className="w-full hover:scale-105 transition-transform"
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
