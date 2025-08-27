import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface CarouselProps {
  children: React.ReactNode[];
  autoplay?: boolean;
  autoplayInterval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  className?: string;
  cardsPerSlide?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
}

export const Carousel: React.FC<CarouselProps> = ({
  children,
  autoplay = true,
  autoplayInterval = 4000,
  showArrows = true,
  showDots = true,
  className = '',
  cardsPerSlide = { mobile: 1, tablet: 2, desktop: 3 },
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayRef = useRef<NodeJS.Timeout>();

  // Calculate how many cards to show based on screen size
  const getCardsPerSlide = () => {
    if (typeof window === 'undefined') return cardsPerSlide.desktop || 3;
    
    const width = window.innerWidth;
    if (width < 640) return cardsPerSlide.mobile || 1;
    if (width < 1024) return cardsPerSlide.tablet || 2;
    return cardsPerSlide.desktop || 3;
  };

  const currentCardsPerSlide = getCardsPerSlide();
  const totalSlides = Math.ceil(children.length / currentCardsPerSlide);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (autoplay && !isPaused) {
      autoplayRef.current = setInterval(next, autoplayInterval);
    }
    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [autoplay, autoplayInterval, isPaused, totalSlides]);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  // Get current slide items
  const getCurrentSlideItems = () => {
    const startIndex = currentIndex * currentCardsPerSlide;
    const endIndex = startIndex + currentCardsPerSlide;
    return children.slice(startIndex, endIndex);
  };

  return (
    <div
      className={`relative overflow-hidden px-2 sm:px-4 lg:px-6 ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex transition-transform duration-500 ease-in-out">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="w-full flex-shrink-0"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-2 lg:gap-2">
              {getCurrentSlideItems().map((child, index) => (
                <div key={index} className="w-full">
                  {child}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {showArrows && totalSlides > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-0 sm:left-2 lg:left-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white text-gray-700 hover:text-gray-900 p-2 sm:p-2.5 lg:p-3 rounded-full shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 z-10 border border-gray-200 hover:border-gray-300"
            aria-label="Previous slide"
          >
            <ChevronLeftIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 sm:right-2 lg:right-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white text-gray-700 hover:text-gray-900 p-2 sm:p-2.5 lg:p-3 rounded-full shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 z-10 border border-gray-200 hover:border-gray-300"
            aria-label="Next slide"
          >
            <ChevronRightIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </button>
        </>
      )}

      {showDots && totalSlides > 1 && (
        <div className="absolute bottom-2 sm:bottom-3 lg:bottom-2 left-1/2 -translate-x-1/2 flex space-x-1.5 sm:space-x-2 z-10">
          {Array.from({ length: totalSlides }, (_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-1.5 h-1.5 sm:w-1.5 sm:h-1.5 rounded-full transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-primary-500 ${
                index === currentIndex
                  ? 'bg-primary-500 scale-125'
                  : 'bg-white/70 hover:bg-white/90'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface HorizontalScrollCarouselProps {
  children: React.ReactNode[];
  className?: string;
  itemClassName?: string;
}

export const HorizontalScrollCarousel: React.FC<HorizontalScrollCarouselProps> = ({
  children,
  className = '',
  itemClassName = '',
}) => {
  return (
    <div className={`overflow-x-auto scrollbar-hide ${className}`}>
      <div className="flex space-x-3 sm:space-x-4 pb-4 px-2 sm:px-0">
        {children.map((child, index) => (
          <div
            key={index}
            className={`flex-shrink-0 ${itemClassName}`}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
};
