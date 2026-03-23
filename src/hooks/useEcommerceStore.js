import { useEffect, useMemo, useState } from 'react'
import { STORAGE_KEYS } from '../constants/ecommerce'
import { createId, emptyProductForm } from '../utils/ecommerce'
import { readStorage, seedStorage, writeStorage } from '../utils/storage'

function useEcommerceStore() {
  const [users, setUsers] = useState([])
  const [stores, setStores] = useState([])
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [session, setSession] = useState(null)
  const [activePanel, setActivePanel] = useState('overview')
  const [authState, setAuthState] = useState({ open: false, mode: 'login', role: 'user' })
  const [menuOpen, setMenuOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [editingProductId, setEditingProductId] = useState(null)
  const [productForm, setProductForm] = useState(emptyProductForm())
  const [search, setSearch] = useState('')

  useEffect(() => {
    seedStorage()
    setUsers(readStorage(STORAGE_KEYS.users, []))
    setStores(readStorage(STORAGE_KEYS.stores, []))
    setProducts(readStorage(STORAGE_KEYS.products, []))
    setOrders(readStorage(STORAGE_KEYS.orders, []))
    setSession(readStorage(STORAGE_KEYS.session, null))
  }, [])

  useEffect(() => {
    if (!message) return undefined
    const timer = window.setTimeout(() => setMessage(''), 2500)
    return () => window.clearTimeout(timer)
  }, [message])

  useEffect(() => {
    setActivePanel(session ? session.role : 'overview')
  }, [session])

  const currentUser = useMemo(() => {
    if (!session) return null
    if (session.role === 'store') return stores.find((item) => item.id === session.id) || null
    return users.find((item) => item.id === session.id) || null
  }, [session, stores, users])

  const storeMap = useMemo(() => Object.fromEntries(stores.map((store) => [store.id, store])), [stores])
  const userMap = useMemo(() => Object.fromEntries(users.map((user) => [user.id, user])), [users])

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return products
    const keyword = search.trim().toLowerCase()
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword),
    )
  }, [products, search])

  const currentWishlist = currentUser?.wishlist || []
  const currentCart = currentUser?.cart || []
  const storeProducts = session?.role === 'store' ? products.filter((item) => item.storeId === session.id) : []
  const storeOrders = session?.role === 'store' ? orders.filter((item) => item.storeId === session.id) : []
  const userOrders = session?.role === 'user' ? orders.filter((item) => item.userId === session.id) : []

  function syncState(nextUsers, nextStores, nextProducts, nextOrders, nextSession = session) {
    setUsers(nextUsers)
    setStores(nextStores)
    setProducts(nextProducts)
    setOrders(nextOrders)
    setSession(nextSession)

    writeStorage(STORAGE_KEYS.users, nextUsers)
    writeStorage(STORAGE_KEYS.stores, nextStores)
    writeStorage(STORAGE_KEYS.products, nextProducts)
    writeStorage(STORAGE_KEYS.orders, nextOrders)
    writeStorage(STORAGE_KEYS.session, nextSession)
  }

  function openAuth(mode, role = mode === 'register' ? 'user' : 'user') {
    setAuthState({ open: true, mode, role })
    setMenuOpen(false)
  }

  function setAuthRole(role) {
    setAuthState((prev) => ({ ...prev, role }))
  }

  function closeAuth() {
    setAuthState((prev) => ({ ...prev, open: false }))
  }

  function handleAuthSubmit(form) {
    const role = authState.role

    if (authState.mode === 'register') {
      if (role === 'store') {
        const exists = stores.some((item) => item.email === form.email)
        if (exists) return setMessage('Email store da ton tai')

        const newStore = {
          id: createId('store'),
          role: 'store',
          storeName: form.storeName,
          ownerName: form.fullName,
          email: form.email,
          password: form.password,
          phone: form.phone,
          description: form.description,
        }

        syncState(users, [newStore, ...stores], products, orders, { role: 'store', id: newStore.id })
        setMessage('Da tao tai khoan store')
        return closeAuth()
      }

      const exists = users.some((item) => item.email === form.email)
      if (exists) return setMessage('Email user da ton tai')

      const newUser = {
        id: createId('user'),
        role: 'user',
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        phone: form.phone,
        address: form.address,
        cart: [],
        wishlist: [],
      }

      syncState([newUser, ...users], stores, products, orders, { role: 'user', id: newUser.id })
      setMessage('Da tao tai khoan user')
      return closeAuth()
    }

    if (role === 'store') {
      const store = stores.find((item) => item.email === form.email && item.password === form.password)
      if (!store) return setMessage('Sai thong tin dang nhap store')

      syncState(users, stores, products, orders, { role: 'store', id: store.id })
      setMessage('Dang nhap store thanh cong')
      return closeAuth()
    }

    const user = users.find((item) => item.email === form.email && item.password === form.password && item.role === role)
    if (!user) return setMessage(`Sai thong tin dang nhap ${role}`)

    syncState(users, stores, products, orders, { role: user.role, id: user.id })
    setMessage(`Dang nhap ${role} thanh cong`)
    closeAuth()
  }

  function loginAdminDemo() {
    const admin = users.find((item) => item.role === 'admin')
    if (!admin) return
    syncState(users, stores, products, orders, { role: 'admin', id: admin.id })
    setMenuOpen(false)
    setMessage('Dang nhap admin demo')
  }

  function logout() {
    syncState(users, stores, products, orders, null)
    setMenuOpen(false)
    setMessage('Da dang xuat')
  }

  function requireUserAction(callback) {
    if (!session || session.role !== 'user') {
      openAuth('login', 'user')
      return setMessage('Can dang nhap user de su dung chuc nang nay')
    }
    callback()
  }

  function toggleWishlist(productId) {
    requireUserAction(() => {
      const nextUsers = users.map((user) => {
        if (user.id !== session.id) return user
        const wishlist = user.wishlist.includes(productId)
          ? user.wishlist.filter((item) => item !== productId)
          : [productId, ...user.wishlist]
        return { ...user, wishlist }
      })
      syncState(nextUsers, stores, products, orders)
      setMessage('Da cap nhat yeu thich')
    })
  }

  function addToCart(productId) {
    requireUserAction(() => {
      const nextUsers = users.map((user) => {
        if (user.id !== session.id) return user

        const existing = user.cart.find((item) => item.productId === productId)
        const cart = existing
          ? user.cart.map((item) => (item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item))
          : [{ productId, quantity: 1 }, ...user.cart]

        return { ...user, cart }
      })

      syncState(nextUsers, stores, products, orders)
      setMessage('Da them vao gio hang')
    })
  }

  function updateCartQuantity(productId, quantity) {
    const nextUsers = users.map((user) => {
      if (user.id !== session.id) return user
      const cart = quantity <= 0
        ? user.cart.filter((item) => item.productId !== productId)
        : user.cart.map((item) => (item.productId === productId ? { ...item, quantity } : item))
      return { ...user, cart }
    })

    syncState(nextUsers, stores, products, orders)
  }

  function handleCheckout() {
    if (!session || session.role !== 'user' || currentCart.length === 0) return setMessage('Khong co san pham de thanh toan')

    const createdOrders = currentCart.map((item) => {
      const product = products.find((entry) => entry.id === item.productId)
      return {
        id: createId('order'),
        userId: session.id,
        productId: item.productId,
        storeId: product.storeId,
        quantity: item.quantity,
        total: product.price * item.quantity,
        status: 'paid',
        createdAt: new Date().toISOString(),
      }
    })

    const nextOrders = [...createdOrders, ...orders]
    const nextProducts = products.map((product) => {
      const purchased = currentCart.find((item) => item.productId === product.id)
      return purchased ? { ...product, stock: Math.max(0, product.stock - purchased.quantity) } : product
    })
    const nextUsers = users.map((user) => (user.id === session.id ? { ...user, cart: [] } : user))

    syncState(nextUsers, stores, nextProducts, nextOrders)
    setMessage('Thanh toan thanh cong')
  }

  function handleProductSubmit(event) {
    event.preventDefault()
    if (!session || session.role !== 'store') return

    const payload = {
      ...productForm,
      price: Number(productForm.price),
      stock: Number(productForm.stock),
      storeId: session.id,
      accent: productForm.accent || 'from-orange-300 via-amber-200 to-white',
    }

    if (editingProductId) {
      syncState(users, stores, products.map((product) => (product.id === editingProductId ? { ...product, ...payload } : product)), orders)
      setMessage('Da cap nhat san pham')
    } else {
      syncState(users, stores, [{ id: createId('prod'), ...payload }, ...products], orders)
      setMessage('Da them san pham moi')
    }

    setEditingProductId(null)
    setProductForm(emptyProductForm())
  }

  function handleEditProduct(product) {
    setEditingProductId(product.id)
    setProductForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description,
      accent: product.accent,
    })
    setActivePanel('store')
  }

  function cancelEditProduct() {
    setEditingProductId(null)
    setProductForm(emptyProductForm())
  }

  function handleDeleteProduct(productId) {
    const nextProducts = products.filter((product) => product.id !== productId)
    const nextOrders = orders.filter((order) => order.productId !== productId)
    const nextUsers = users.map((user) => ({
      ...user,
      wishlist: user.wishlist.filter((item) => item !== productId),
      cart: user.cart.filter((item) => item.productId !== productId),
    }))

    syncState(nextUsers, stores, nextProducts, nextOrders)
    setMessage('Da xoa san pham')
  }

  return {
    activePanel,
    addToCart,
    authState,
    cancelEditProduct,
    closeAuth,
    currentCart,
    currentUser,
    currentWishlist,
    editingProductId,
    filteredProducts,
    handleAuthSubmit,
    handleCheckout,
    handleDeleteProduct,
    handleEditProduct,
    handleProductSubmit,
    loginAdminDemo,
    logout,
    menuOpen,
    message,
    onOpenAuth: openAuth,
    setAuthRole,
    orders,
    productForm,
    products,
    search,
    session,
    setActivePanel,
    setMenuOpen,
    setProductForm,
    setSearch,
    storeMap,
    storeOrders,
    storeProducts,
    stores,
    toggleWishlist,
    updateCartQuantity,
    userMap,
    userOrders,
    users,
  }
}

export default useEcommerceStore
