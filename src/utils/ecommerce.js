export function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function formatMoney(value) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)
}

export function emptyProductForm() {
  return {
    name: '',
    category: '',
    price: '',
    stock: '',
    description: '',
    accent: 'from-orange-300 via-amber-200 to-white',
  }
}
