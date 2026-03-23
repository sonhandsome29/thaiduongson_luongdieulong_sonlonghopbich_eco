import { categoryList } from '../constants/ecommerce'
import { formatMoney } from '../utils/ecommerce'
import { CartIcon, HeartIcon } from './icons'
import { EmptyState } from './ui'

function StorefrontSection({
  cart,
  onAddToCart,
  onCheckout,
  onToggleWishlist,
  onUpdateQuantity,
  products,
  session,
  storeMap,
  wishlist,
}) {
  const cartItems = cart
    .map((entry) => ({ ...entry, product: products.find((item) => item.id === entry.productId) }))
    .filter((item) => item.product)

  const wishedProducts = wishlist.map((id) => products.find((item) => item.id === id)).filter(Boolean)
  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  return (
    <section className="grid gap-6 xl:grid-cols-[1.45fr_0.55fr]">
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/80 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">Storefront</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950">San pham demo cho user mua hang</h2>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-500">
            {categoryList.map((category) => (
              <span key={category} className="rounded-full bg-slate-100 px-3 py-2">
                {category}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              store={storeMap[product.storeId]}
              wished={wishlist.includes(product.id)}
              onAddToCart={() => onAddToCart(product.id)}
              onWishlist={() => onToggleWishlist(product.id)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <CartPanel cartItems={cartItems} onCheckout={onCheckout} onUpdateQuantity={onUpdateQuantity} session={session} total={total} />
        <WishlistPanel products={wishedProducts} />
      </div>
    </section>
  )
}

function ProductCard({ product, store, wished, onAddToCart, onWishlist }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white">
      <div className={`relative h-60 bg-gradient-to-br ${product.accent} p-5`}>
        <div className="absolute right-4 top-4 flex gap-2">
          <button
            type="button"
            onClick={onWishlist}
            className={`rounded-full border p-2.5 transition ${wished ? 'border-rose-200 bg-rose-50 text-rose-600' : 'border-white/70 bg-white/80 text-slate-700'}`}
          >
            <HeartIcon className="h-4 w-4" filled={wished} />
          </button>
        </div>
        <div className="flex h-full flex-col justify-between rounded-[22px] border border-white/60 bg-white/55 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            <span>{product.category}</span>
            <span>Stock {product.stock}</span>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-slate-950">{product.name}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{product.description}</p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">{store?.storeName}</p>
              <p className="font-display text-2xl font-bold text-orange-600">{formatMoney(product.price)}</p>
            </div>
            <div className="rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white">
              Local
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 p-5">
        <button
          type="button"
          onClick={onAddToCart}
          className="flex-1 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Them vao gio
        </button>
        <button
          type="button"
          onClick={onWishlist}
          className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-600"
        >
          Yeu thich
        </button>
      </div>
    </article>
  )
}

function CartPanel({ cartItems, onCheckout, onUpdateQuantity, session, total }) {
  return (
    <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/80">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">Cart</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-slate-950">Gio hang user</h3>
        </div>
        <CartIcon className="h-6 w-6 text-slate-400" />
      </div>
      <div className="mt-5 space-y-3">
        {cartItems.length ? (
          cartItems.map((item) => (
            <div key={item.productId} className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900">{item.product.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{formatMoney(item.product.price)}</p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1">
                  <button type="button" onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)} className="px-2 text-slate-500">-</button>
                  <span className="min-w-6 text-center text-sm font-semibold">{item.quantity}</span>
                  <button type="button" onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)} className="px-2 text-slate-500">+</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <EmptyState title="Chua co san pham" description="Dang nhap user va them san pham vao gio de checkout." />
        )}
      </div>
      <div className="mt-5 rounded-2xl bg-slate-950 p-5 text-white">
        <div className="flex items-center justify-between text-sm text-white/70">
          <span>So mat hang</span>
          <span>{cartItems.length}</span>
        </div>
        <div className="mt-3 flex items-center justify-between font-display text-2xl font-bold">
          <span>Tong</span>
          <span>{formatMoney(total)}</span>
        </div>
        <button
          type="button"
          onClick={onCheckout}
          className="mt-5 w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-50"
        >
          {session?.role === 'user' ? 'Thanh toan' : 'Dang nhap user de thanh toan'}
        </button>
      </div>
    </section>
  )
}

function WishlistPanel({ products }) {
  return (
    <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/80">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">Wishlist</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-slate-950">San pham yeu thich</h3>
        </div>
        <HeartIcon className="h-6 w-6 text-rose-500" filled />
      </div>
      <div className="mt-5 space-y-3">
        {products.length ? (
          products.map((item) => (
            <div key={item.id} className="rounded-2xl bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">{item.name}</p>
              <p className="mt-1 text-sm text-slate-500">{formatMoney(item.price)}</p>
            </div>
          ))
        ) : (
          <EmptyState title="Chua co yeu thich" description="Bam vao icon tim o san pham de luu wishlist." />
        )}
      </div>
    </section>
  )
}

export default StorefrontSection
