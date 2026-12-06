function isCountableSale(order) {
  return ['paid', 'cash on delivery'].includes(String(order.paymentStatus || '').toLowerCase())
}

function isSameLocalDay(left, right) {
  return left.getFullYear() === right.getFullYear()
    && left.getMonth() === right.getMonth()
    && left.getDate() === right.getDate()
}

export function summarizeOrderSales(orders, now = new Date()) {
  const monthOrders = orders.filter((order) => {
    const date = new Date(order.createdAt)
    return !Number.isNaN(date.valueOf())
      && date.getFullYear() === now.getFullYear()
      && date.getMonth() === now.getMonth()
      && isCountableSale(order)
  })
  const todayOrders = monthOrders.filter((order) => isSameLocalDay(new Date(order.createdAt), now))
  const total = (entries) => entries.reduce((sum, order) => sum + (Number(order.total) || 0), 0)
  return {
    todayCount: todayOrders.length,
    todayTotal: total(todayOrders),
    monthCount: monthOrders.length,
    monthTotal: total(monthOrders),
  }
}

function safeCell(value) {
  let text = String(value ?? '')
  if (/^\s*[=+\-@]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

export function createOrdersCsv(orders) {
  const headers = [
    'Order ID',
    'Order date',
    'Customer name',
    'Mobile',
    'Email',
    'PIN code',
    'Delivery address',
    'Delivery instructions',
    'Product',
    'Variant',
    'Quantity',
    'Unit',
    'Unit price',
    'Line total',
    'Subtotal',
    'Delivery charge',
    'GST',
    'Order total',
    'Payment method',
    'Payment status',
    'Fulfillment status',
    'Tracking reference',
  ]
  const rows = orders.flatMap((order) => {
    const items = order.items?.length ? order.items : [{}]
    return items.map((item) => [
      order.orderId,
      order.createdAt,
      order.customerName,
      order.phone,
      order.email,
      order.pincode,
      order.address,
      order.instructions,
      item.name,
      item.variantLabel,
      item.quantity,
      item.unit,
      item.unitPrice,
      item.lineTotal,
      order.subtotal,
      order.shippingCharge,
      order.gstAmount,
      order.total,
      order.paymentMethod,
      order.paymentStatus,
      order.fulfillmentStatus,
      order.trackingReference,
    ].map(safeCell).join(','))
  })
  return `\uFEFF${[headers, ...rows].map((row) => Array.isArray(row) ? row.map(safeCell).join(',') : row).join('\r\n')}`
}

export function downloadOrdersCsv(orders) {
  const blob = new Blob([createOrdersCsv(orders)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `pahadikiltu-orders-${new Date().toISOString().slice(0, 10)}.csv`
  anchor.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
