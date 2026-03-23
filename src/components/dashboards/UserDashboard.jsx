import { formatMoney } from '../../utils/ecommerce'
import { DashboardCard, EmptyState } from '../ui'

function UserDashboard({ orders, products, storeMap, user }) {
  return (
    <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <DashboardCard title="Tai khoan user" subtitle="Thong tin da luu localStorage">
        <div className="rounded-[28px] bg-slate-50 p-5">
          <p className="font-display text-2xl font-bold text-slate-950">{user.fullName}</p>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Dia chi: {user.address}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-slate-500">
            <span className="rounded-full bg-white px-3 py-2">Cart {user.cart.length}</span>
            <span className="rounded-full bg-white px-3 py-2">Wishlist {user.wishlist.length}</span>
            <span className="rounded-full bg-white px-3 py-2">Orders {orders.length}</span>
          </div>
        </div>
      </DashboardCard>

      <DashboardCard title="Lich su thanh toan" subtitle="User xem don da mua">
        <div className="space-y-3">
          {orders.length ? (
            orders.map((order) => {
              const product = products.find((item) => item.id === order.productId)
              return (
                <div key={order.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-900">{product?.name || 'San pham da xoa'}</p>
                      <p className="mt-1 text-sm text-slate-500">Store: {storeMap[order.storeId]?.storeName}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-orange-600">{formatMoney(order.total)}</p>
                      <p className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</p>
                    </div>
                  </div>
                </div>
              )
            })
          ) : (
            <EmptyState title="Chua co lich su thanh toan" description="Them san pham vao gio va bam thanh toan de tao order." />
          )}
        </div>
      </DashboardCard>
    </section>
  )
}

export default UserDashboard
