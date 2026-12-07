export function findKinnauriRajmaProduct(products) {
  return products.find((product) => {
    const name = String(product.name ?? '').trim().replace(/\s+/g, ' ').toLowerCase()
    const sku = String(product.sku ?? '').trim().toLowerCase()
    return name === 'kinnauri rajma' || sku.endsWith('-kinnauri-rajma')
  })
}
