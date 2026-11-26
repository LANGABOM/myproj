export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

export const FREE_SHIPPING_THRESHOLD = 150;
export const SHIPPING_PRICE = 8;
export const getShipping = (subtotal: number) => subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_PRICE;
