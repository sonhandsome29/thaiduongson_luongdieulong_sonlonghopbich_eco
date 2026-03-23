import { STORAGE_KEYS } from '../constants/ecommerce'
import { demoOrders, demoStores, demoUsers, productSeeds } from '../data/seeds'

export function seedStorage() {
  if (!window.localStorage.getItem(STORAGE_KEYS.users)) writeStorage(STORAGE_KEYS.users, demoUsers)
  if (!window.localStorage.getItem(STORAGE_KEYS.stores)) writeStorage(STORAGE_KEYS.stores, demoStores)
  if (!window.localStorage.getItem(STORAGE_KEYS.products)) writeStorage(STORAGE_KEYS.products, productSeeds)
  if (!window.localStorage.getItem(STORAGE_KEYS.orders)) writeStorage(STORAGE_KEYS.orders, demoOrders)
  if (!window.localStorage.getItem(STORAGE_KEYS.session)) writeStorage(STORAGE_KEYS.session, null)
}

export function readStorage(key, fallback) {
  const raw = window.localStorage.getItem(key)
  if (!raw) return fallback

  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value))
}
