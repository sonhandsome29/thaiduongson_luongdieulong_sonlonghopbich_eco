import { formatMoney } from '../../utils/ecommerce'
import { DashboardCard, StatBox } from '../ui'

function AdminDashboard({ orders, products, storeMap, stores, users }) {
  return (
    <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-6">
        <DashboardCard title="Tong quan admin" subtitle="Theo doi he thong">
          <div className="grid gap-4 sm:grid-cols-2">
            <StatBox label="Stores" value={stores.length} />
            <StatBox label="Users" value={users.filter((item) => item.role === 'user').length} />
            <StatBox label="Products" value={products.length} />
            <StatBox label="Orders" value={orders.length} />
          </div>
        </DashboardCard>

        <DashboardCard title="Thong tin stores" subtitle="Admin xem chi tiet store va san pham">
          <div className="space-y-3">
            {stores.map((store) => {
              const count = products.filter((product) => product.storeId === store.id).length
              return (
                <div key={store.id} className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-900">{store.storeName}</p>
                      <p className="mt-1 text-sm text-slate-500">{store.ownerName} - {store.email}</p>
                    </div>
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">{count} products</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{store.description}</p>
                </div>
              )
            })}
          </div>
        </DashboardCard>
      </div>

      <div className="space-y-6">
        <DashboardCard title="Tat ca san pham" subtitle="Admin xem store nao dang ban gi">
          <div className="overflow-hidden rounded-3xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">San pham</th>
                  <th className="px-4 py-3 font-semibold">Store</th>
                  <th className="px-4 py-3 font-semibold">Gia</th>
                  <th className="px-4 py-3 font-semibold">Ton</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{product.name}</p>
                      <p className="text-xs text-slate-500">{product.category}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{storeMap[product.storeId]?.storeName}</td>
                    <td className="px-4 py-3 text-slate-600">{formatMoney(product.price)}</td>
                    <td className="px-4 py-3 text-slate-600">{product.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardCard>

        <DashboardCard title="Thong tin users" subtitle="Admin xem danh sach user da dang ky">
          <div className="space-y-3">
            {users.filter((user) => user.role === 'user').map((user) => (
              <div key={user.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{user.fullName}</p>
                    <p className="mt-1 text-sm text-slate-500">{user.email} - {user.phone}</p>
                  </div>
                  <div className="flex gap-2 text-xs font-semibold text-slate-500">
                    <span className="rounded-full bg-slate-100 px-3 py-1">Cart {user.cart.length}</span>
                    <span className="rounded-full bg-slate-100 px-3 py-1">Wish {user.wishlist.length}</span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600">Dia chi: {user.address}</p>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </section>
  )
}

export default AdminDashboard
