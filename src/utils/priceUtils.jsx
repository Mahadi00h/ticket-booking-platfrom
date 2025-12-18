/**
 * Calculate total price
 */
export const calculateTotalPrice = (unitPrice, quantity) => {
  const price = Number(unitPrice) || 0;
  const qty = Number(quantity) || 0;
  return price * qty;
};

/**
 * Calculate discount percentage
 */
export const calculateDiscountPercentage = (originalPrice, discountedPrice) => {
  if (!originalPrice || originalPrice <= 0) return 0;
  const discount = ((originalPrice - discountedPrice) / originalPrice) * 100;
  return Math.round(discount);
};

/**
 * Apply discount to price
 */
export const applyDiscount = (price, discountPercent) => {
  const discount = Number(discountPercent) || 0;
  return price * (1 - discount / 100);
};

/**
 * Calculate service fee (if applicable)
 */
export const calculateServiceFee = (amount, feePercent = 2.5) => {
  return (amount * feePercent) / 100;
};

/**
 * Calculate total with fee
 */
export const calculateTotalWithFee = (amount, feePercent = 2.5) => {
  const fee = calculateServiceFee(amount, feePercent);
  return amount + fee;
};

/**
 * Format price breakdown
 */
export const getPriceBreakdown = (unitPrice, quantity, includeFee = false) => {
  const subtotal = calculateTotalPrice(unitPrice, quantity);
  const serviceFee = includeFee ? calculateServiceFee(subtotal) : 0;
  const total = subtotal + serviceFee;
  
  return {
    unitPrice: Number(unitPrice),
    quantity: Number(quantity),
    subtotal,
    serviceFee,
    total,
  };
};

/**
 * Validate price
 */
export const isValidPrice = (price) => {
  const num = Number(price);
  return !isNaN(num) && num >= 0;
};

/**
 * Round price to 2 decimal places
 */
export const roundPrice = (price) => {
  return Math.round(price * 100) / 100;
};

/**
 * Convert cents to dollars
 */
export const centsToDollars = (cents) => {
  return cents / 100;
};

/**
 * Convert dollars to cents
 */
export const dollarsToCents = (dollars) => {
  return Math.round(dollars * 100);
};
