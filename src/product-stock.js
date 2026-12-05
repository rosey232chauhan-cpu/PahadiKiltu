export function getAvailabilityBadge(stock, unavailable) {
  const outOfStock = unavailable || stock <= 0
  const lowStock = !outOfStock && stock < 10
  return {
    label: outOfStock ? 'Out of stock' : lowStock ? `Only ${stock} kg left` : `${stock} kg available`,
    lowStock,
  }
}
