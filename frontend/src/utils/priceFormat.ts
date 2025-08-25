export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('uz-UZ', {
    style: 'currency',
    currency: 'UZS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const calcDiscount = (originalPrice: number, discountPercent: number): number => {
  return Math.floor(originalPrice * discountPercent / 100);
};

export const calcFinalPrice = (originalPrice: number, discountPercent: number): number => {
  const discountAmount = calcDiscount(originalPrice, discountPercent);
  return originalPrice - discountAmount;
};

export const formatDiscountPercent = (percent: number): string => {
  return `-${percent}%`;
};
