export function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

export function countStems(quantities) {
  return Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0);
}

export function calculateFlowersCost(flowers, quantities) {
  const total = flowers.reduce(
    (sum, flower) => sum + flower.price * (quantities[flower.id] || 0),
    0
  );
  return roundMoney(total);
}

export function calculateBouquetPrice(flowersCost, wrappingPrice, multiplier) {
  if (flowersCost <= 0) {
    return 0;
  }
  return roundMoney((flowersCost + wrappingPrice) * multiplier);
}
