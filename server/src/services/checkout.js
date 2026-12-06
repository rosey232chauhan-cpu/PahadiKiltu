function clean(value, maximumLength) {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maximumLength)
}

export function getProductQuantityStep(product) {
  if (['dried-fruits', 'dry-fruits'].includes(product.categorySlug)) return 0.25
  return product.categorySlug === 'grains' ? 1 : 0.5
}

export function validateCheckoutCustomer(input = {}) {
  input = input || {}
  const customer = {
    name: clean(input.name, 120),
    phone: String(input.phone ?? '').replace(/\D/g, ''),
    email: clean(input.email, 254).toLowerCase(),
    pincode: String(input.pincode ?? '').trim(),
    house: clean(input.house, 100),
    locality: clean(input.locality, 150),
    landmark: clean(input.landmark, 120),
    city: clean(input.city, 100),
    district: clean(input.district, 100),
    state: clean(input.state, 80),
    instructions: clean(input.instructions, 500),
  }
  const errors = {}
  const validNameCharacters = /^[\p{L}\p{M}][\p{L}\p{M}.'’ -]*$/u

  if (String(input.name ?? '').length > 120 || customer.name.length < 2 || !validNameCharacters.test(customer.name)) {
    errors.name = 'Enter a valid name using letters and common punctuation.'
  }
  if (!/^[6-9]\d{9}$/.test(customer.phone)) {
    errors.phone = 'Please enter a valid 10-digit mobile number.'
  }
  if (String(input.email ?? '').length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!/^\d{6}$/.test(customer.pincode)) {
    errors.pincode = 'PIN code must contain exactly 6 digits.'
  }
  for (const [field, label] of [
    ['house', 'House / building / flat number'],
    ['locality', 'Street / locality / village'],
    ['city', 'City / town'],
    ['district', 'District'],
    ['state', 'State'],
  ]) {
    if (!customer[field]) errors[field] = `Please enter ${label.toLowerCase()}.`
  }
  for (const [field, maximum] of Object.entries({
    house: 100,
    locality: 150,
    landmark: 120,
    city: 100,
    district: 100,
    state: 80,
    instructions: 500,
  })) {
    if (String(input[field] ?? '').length > maximum) {
      errors[field] = `Please keep this field to ${maximum} characters or fewer.`
    }
  }

  customer.address = [
    customer.house,
    customer.locality,
    customer.landmark,
    customer.city,
    customer.district,
    customer.state,
    customer.pincode,
  ].filter(Boolean).join(', ')

  return { customer, errors }
}

export function getPincodeServiceability(pincode, env = process.env) {
  if (!/^\d{6}$/.test(String(pincode ?? ''))) {
    return { status: 'invalid', message: 'PIN code must contain exactly 6 digits.' }
  }
  const serviceable = String(env.SERVICEABLE_PINCODES || '')
    .split(/[\s,;]+/)
    .filter((entry) => /^\d{6}$/.test(entry))

  if (!serviceable.length) {
    return {
      status: 'unverified',
      message: 'Delivery availability is not configured for this PIN code. We will confirm it after you place your order.',
    }
  }
  if (serviceable.includes(String(pincode))) {
    return { status: 'serviceable', message: 'Delivery is available for this PIN code.' }
  }
  return {
    status: 'not_serviceable',
    message: 'Sorry, we currently do not deliver to this PIN code. You may still place an order; the store will confirm delivery availability.',
  }
}
