export function getAvailabilityBadge(stock, unavailable) {
  const outOfStock = unavailable || stock <= 0
  const lowStock = !outOfStock && stock < 10
  const stockAmount = stock < 1
    ? `${Math.round(stock * 1000)} g`
    : `${Number.isInteger(stock) ? stock : Number(stock.toFixed(2))} kg`
  return {
    label: outOfStock ? 'Out of stock' : lowStock ? `Only ${stockAmount} left` : `${stockAmount} available`,
    lowStock,
  }
}
