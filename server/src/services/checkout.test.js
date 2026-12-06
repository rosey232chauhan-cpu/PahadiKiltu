import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getPincodeServiceability, getProductQuantityStep, validateCheckoutCustomer } from './checkout.js'

const validCustomer = {
  name: '  Asha   Thakur ',
  phone: '9876543210',
  email: 'asha@example.com',
  pincode: '171201',
  house: ' House 4 ',
  locality: 'Village  Rampur',
  landmark: '',
  city: 'Kotkhai',
  district: 'Shimla',
  state: 'Himachal Pradesh',
  instructions: '',
}

test('normalizes checkout customer details and builds a village-friendly address', () => {
  const { customer, errors } = validateCheckoutCustomer(validCustomer)
  assert.deepEqual(errors, {})
  assert.equal(customer.name, 'Asha Thakur')
  assert.equal(customer.locality, 'Village Rampur')
  assert.equal(customer.address, 'House 4, Village Rampur, Kotkhai, Shimla, Himachal Pradesh, 171201')
})

test('reports individual invalid fields without dropping the other customer details', () => {
  const { customer, errors } = validateCheckoutCustomer({
    ...validCustomer,
    name: 'Asha 42',
    phone: '12345',
    email: 'not-an-email',
    pincode: '17120A',
    house: '',
  })
  assert.equal(errors.name, 'Enter a valid name using letters and common punctuation.')
  assert.equal(errors.phone, 'Please enter a valid 10-digit mobile number.')
  assert.equal(errors.email, 'Please enter a valid email address.')
  assert.equal(errors.pincode, 'PIN code must contain exactly 6 digits.')
  assert.match(errors.house, /house/)
  assert.equal(customer.locality, 'Village Rampur')
})

test('allows an unverified PIN when no delivery list is configured', () => {
  assert.equal(getPincodeServiceability('171201', {}).status, 'unverified')
})

test('distinguishes configured serviceable PINs from non-serviceable PINs', () => {
  const env = { SERVICEABLE_PINCODES: '171201, 171202; 171203' }
  assert.equal(getPincodeServiceability('171202', env).status, 'serviceable')
  assert.equal(getPincodeServiceability('171204', env).status, 'not_serviceable')
  assert.equal(getPincodeServiceability('17120A', env).status, 'invalid')
})

test('uses category-appropriate purchase increments', () => {
  assert.equal(getProductQuantityStep({ categorySlug: 'dried-fruits' }), 0.25)
  assert.equal(getProductQuantityStep({ categorySlug: 'grains' }), 1)
  assert.equal(getProductQuantityStep({ categorySlug: 'fresh-fruits' }), 0.5)
})
