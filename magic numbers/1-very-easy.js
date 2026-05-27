export function calculateSalesTax(amount) {
  const taxRate = 0.15;
  return amount * taxRate;
}

export function applyDiscount(amount) {
  const discountRate = 0.1;
  return amount * (1 - discountRate);
}

export function calculateTotal(baseAmount) {
  const taxRate = 0.15;
  const discountRate = 0.1;
  const tax = baseAmount * taxRate;
  const discount = baseAmount * discountRate;
  return baseAmount + tax - discount;
}
