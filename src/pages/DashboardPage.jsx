import { Link, Navigate } from 'react-router-dom'
import AdminDashboard from '../components/dashboards/AdminDashboard'
import StoreDashboard from '../components/dashboards/StoreDashboard'
import UserDashboard from '../components/dashboards/UserDashboard'
import StorefrontSection from '../components/StorefrontSection'
import useEcommerceStore from '../hooks/useEcommerceStore'

function DashboardPage() {
  const store = useEcommerceStore()

  if (store.session === null && store.users.length === 0 && store.stores.length === 0) {
    return <div className="min-h-screen bg-white" />
  }

  if (!store.session) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-black">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 md:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display text-2xl font-bold">Exclusive Dashboard</p>
            <p className="mt-1 text-sm text-black/60">Logged in as {store.session.role}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link className="border border-black/20 px-5 py-3 text-sm font-medium" to="/">Back to homepage</Link>
            <button className="bg-[#db4444] px-5 py-3 text-sm font-medium text-white" onClick={store.logout}>Logout</button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 md:px-6">
        {store.message ? (
          <div className="rounded border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {store.message}
          </div>
        ) : null}

        {store.session.role === 'admin' ? (
          <AdminDashboard
            orders={store.orders}
            products={store.products}
            storeMap={store.storeMap}
            stores={store.stores}
            users={store.users}
          />
        ) : null}

        {store.session.role === 'store' ? (
          <StoreDashboard
            currentStore={store.currentUser}
            editingProductId={store.editingProductId}
            onCancelEdit={store.cancelEditProduct}
            onDelete={store.handleDeleteProduct}
            onEdit={store.handleEditProduct}
            onSubmit={store.handleProductSubmit}
            orders={store.storeOrders}
            productForm={store.productForm}
            products={store.storeProducts}
            setProductForm={store.setProductForm}
            userMap={store.userMap}
          />
        ) : null}

        {store.session.role === 'user' ? (
          <>
            <UserDashboard
              orders={store.userOrders}
              products={store.products}
              storeMap={store.storeMap}
              user={store.currentUser}
            />
            <StorefrontSection
              cart={store.currentCart}
              onAddToCart={store.addToCart}
              onCheckout={store.handleCheckout}
              onToggleWishlist={store.toggleWishlist}
              onUpdateQuantity={store.updateCartQuantity}
              products={store.filteredProducts}
              session={store.session}
              storeMap={store.storeMap}
              wishlist={store.currentWishlist}
            />
          </>
        ) : null}
      </main>
    </div>
  )
}

export default DashboardPage
