export function getAvailabilityBadge(stock, unavailable) {
  const outOfStock = unavailable || stock <= 0
  const lowStock = !outOfStock && stock < 10
  const stockAmount = stock === 0.5
    ? '500 g'
    : `${Number.isInteger(stock) ? stock : stock.toFixed(1)} kg`
  return {
    label: outOfStock ? 'Out of stock' : lowStock ? `Only ${stockAmount} left` : `${stockAmount} available`,
    lowStock,
  }
}
