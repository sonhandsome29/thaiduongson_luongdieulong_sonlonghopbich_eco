export const productSeeds = [
  {
    id: 'prod-1',
    storeId: 'store-1',
    name: 'Aurora Headphones',
    category: 'Audio',
    price: 1290000,
    stock: 14,
    description: 'Tai nghe premium cho setup hien dai.',
    accent: 'from-orange-300 via-amber-200 to-white',
  },
  {
    id: 'prod-2',
    storeId: 'store-1',
    name: 'Flow Desk Lamp',
    category: 'Home',
    price: 890000,
    stock: 20,
    description: 'Den ban toi gian cho goc lam viec.',
    accent: 'from-sky-300 via-cyan-200 to-white',
  },
  {
    id: 'prod-3',
    storeId: 'store-2',
    name: 'Urban Backpack',
    category: 'Lifestyle',
    price: 740000,
    stock: 32,
    description: 'Balo da nang cho di hoc va di choi.',
    accent: 'from-rose-300 via-pink-200 to-white',
  },
  {
    id: 'prod-4',
    storeId: 'store-2',
    name: 'Slate Bottle',
    category: 'Outdoor',
    price: 320000,
    stock: 45,
    description: 'Binh nuoc giu nhiet gon nhe.',
    accent: 'from-emerald-300 via-green-200 to-white',
  },
]

export const demoUsers = [
  {
    id: 'admin-1',
    role: 'admin',
    fullName: 'Admin Exclusive',
    email: 'admin@exclusive.local',
    password: 'admin123',
    phone: '0900000000',
    address: 'Head Office',
    cart: [],
    wishlist: [],
  },
  {
    id: 'user-1',
    role: 'user',
    fullName: 'Nguyen Minh Thu',
    email: 'thu@demo.com',
    password: '123456',
    phone: '0911222333',
    address: 'Da Nang',
    cart: [{ productId: 'prod-1', quantity: 1 }],
    wishlist: ['prod-3'],
  },
]

export const demoStores = [
  {
    id: 'store-1',
    role: 'store',
    storeName: 'Luma Studio',
    ownerName: 'Tran Quoc Nam',
    email: 'luma@demo.com',
    password: '123456',
    phone: '0909888777',
    description: 'Store phu kien va decor phong cach toi gian.',
  },
  {
    id: 'store-2',
    role: 'store',
    storeName: 'North Market',
    ownerName: 'Le Bao Ngan',
    email: 'north@demo.com',
    password: '123456',
    phone: '0933555666',
    description: 'Store lifestyle va outdoor can ban.',
  },
]

export const demoOrders = [
  {
    id: 'order-1',
    userId: 'user-1',
    productId: 'prod-3',
    storeId: 'store-2',
    quantity: 1,
    total: 740000,
    status: 'paid',
    createdAt: '2026-03-22T10:00:00.000Z',
  },
]
