function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  }[character]))
}

function formatCurrency(value) {
  return `₹${Number(value || 0).toFixed(2)}`
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(value))
}

function emailRows(order) {
  return order.items.map((item) => `
    <tr>
      <td>${escapeHtml(item.name)}${item.variantLabel ? ` — ${escapeHtml(item.variantLabel)}` : ''}</td>
      <td>${escapeHtml(item.quantity)} ${escapeHtml(item.unit || 'item')}</td>
      <td>${formatCurrency(item.unitPrice)}</td>
      <td>${formatCurrency(item.lineTotal)}</td>
    </tr>`).join('')
}

function paymentLabel(order) {
  if (order.paymentMethod === 'cod') return 'Cash on Delivery'
  return 'UPI'
}

function paymentStatusLabel(order) {
  if (order.status === 'paid') return 'Paid'
  if (order.status === 'confirmed') return 'Cash on Delivery'
  if (order.status === 'cancelled') return 'Cancelled'
  return 'Payment pending'
}

function summaryRows(order) {
  return `
    <p>Subtotal: <strong>${formatCurrency(order.subtotal)}</strong></p>
    <p>Delivery charges: <strong>${formatCurrency(order.shippingCharge)}</strong></p>
    <p>GST: <strong>${formatCurrency(order.gstAmount)}</strong></p>
    <p>Total payable: <strong>${formatCurrency(order.total)}</strong></p>`
}

function addressHtml(order) {
  return escapeHtml(order.address).replace(/, /g, '<br>')
}

function createMessages(order, env) {
  const brandName = 'PahadiKiltu'
  const items = emailRows(order)
  const date = formatDate(order.createdAt)
  const address = addressHtml(order)
  const method = paymentLabel(order)
  const status = paymentStatusLabel(order)
  const summary = summaryRows(order)
  const table = `<table border="1" cellpadding="8" cellspacing="0"><thead><tr><th>Product</th><th>Quantity</th><th>Unit price</th><th>Line total</th></tr></thead><tbody>${items}</tbody></table>`
  const notificationEmail = env.ORDER_NOTIFICATION_EMAIL || env.ADMIN_EMAIL

  return [
    {
      to: [order.email],
      subject: `Your ${brandName} order ${order.orderId} has been received`,
      html: `<h1>Order received</h1><p>Dear ${escapeHtml(order.customerName)},</p><p>Thank you for shopping with ${brandName}. We have received your order.</p><p><strong>Order ID:</strong> ${escapeHtml(order.orderId)}<br><strong>Order date:</strong> ${escapeHtml(date)}<br><strong>Payment method:</strong> ${escapeHtml(method)}<br><strong>Payment status:</strong> ${escapeHtml(status)}</p><h2>Order summary</h2>${table}${summary}<h2>Delivery address</h2><p>${address}<br>Mobile: ${escapeHtml(order.phone)}</p><p>We will notify you when your order is processed. Thank you for supporting local Himachali products and traditions.</p>`,
      text: `Order received: ${order.orderId}\nDate: ${date}\nPayment method: ${method}\nPayment status: ${status}\n${order.items.map((item) => `${item.name} x ${item.quantity} — ${formatCurrency(item.lineTotal)}`).join('\n')}\nSubtotal: ${formatCurrency(order.subtotal)}\nDelivery: ${formatCurrency(order.shippingCharge)}\nGST: ${formatCurrency(order.gstAmount)}\nTotal: ${formatCurrency(order.total)}\nDelivery address: ${order.address}\nMobile: ${order.phone}`,
    },
    {
      to: [notificationEmail],
      subject: `New order — ${brandName} — ${order.orderId}`,
      html: `<h1>New order received</h1><p><strong>Order ID:</strong> ${escapeHtml(order.orderId)}<br><strong>Order date:</strong> ${escapeHtml(date)}<br><strong>Payment method:</strong> ${escapeHtml(method)}<br><strong>Payment status:</strong> ${escapeHtml(status)}<br><strong>PIN delivery check:</strong> ${escapeHtml(order.deliveryServiceability || 'unverified')}</p><h2>Customer</h2><p>${escapeHtml(order.customerName)}<br>${escapeHtml(order.phone)}<br>${escapeHtml(order.email)}</p><h2>Delivery address</h2><p>${address}</p><p><strong>Delivery instructions:</strong> ${escapeHtml(order.instructions || 'None')}</p><h2>Order summary</h2>${table}${summary}`,
      text: `New order: ${order.orderId}\nDate: ${date}\nCustomer: ${order.customerName}\nPhone: ${order.phone}\nEmail: ${order.email}\nAddress: ${order.address}\nPIN delivery check: ${order.deliveryServiceability || 'unverified'}\nDelivery instructions: ${order.instructions || 'None'}\nPayment method: ${method}\nPayment status: ${status}\n${order.items.map((item) => `${item.name} x ${item.quantity} — unit ${formatCurrency(item.unitPrice)} — line ${formatCurrency(item.lineTotal)}`).join('\n')}\nSubtotal: ${formatCurrency(order.subtotal)}\nDelivery: ${formatCurrency(order.shippingCharge)}\nGST: ${formatCurrency(order.gstAmount)}\nTotal: ${formatCurrency(order.total)}`,
    },
  ]
}

export function isOrderEmailConfigured(env = process.env) {
  return Boolean(env.RESEND_API_KEY && env.RESEND_FROM_EMAIL
    && (env.ORDER_NOTIFICATION_EMAIL || env.ADMIN_EMAIL))
}

export async function sendOrderEmails(order, { env = process.env, fetchImpl = fetch } = {}) {
  if (!isOrderEmailConfigured(env)) {
    throw new Error('Order emails are not configured. Set RESEND_API_KEY, RESEND_FROM_EMAIL, and ORDER_NOTIFICATION_EMAIL or ADMIN_EMAIL.')
  }
  const messages = createMessages(order, env)
  const results = await Promise.allSettled(messages.map(async (message) => {
    const response = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from: env.RESEND_FROM_EMAIL, ...message }),
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) {
      throw new Error(`Resend returned HTTP ${response.status}.`)
    }
  }))
  const failures = results.flatMap((result, index) => result.status === 'rejected'
    ? [`${index === 0 ? 'Customer' : 'Business'} email: ${result.reason.message}`]
    : [])
  if (failures.length) {
    throw new Error(`Order was saved, but email delivery failed. ${failures.join(' ')}`)
  }
}

export async function notifyOrderEmails(order) {
  if (!isOrderEmailConfigured()) {
    console.warn(`Order ${order.orderId} was saved, but email notifications are not configured.`)
    return
  }
  try {
    await sendOrderEmails(order)
  } catch (error) {
    console.error(`Order ${order.orderId} was saved, but email notifications could not be sent:`, error)
  }
}
