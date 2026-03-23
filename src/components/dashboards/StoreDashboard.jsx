import { formatMoney } from '../../utils/ecommerce'
import { DashboardCard, EmptyState, Input, TextArea } from '../ui'

function StoreDashboard({
  currentStore,
  editingProductId,
  onCancelEdit,
  onDelete,
  onEdit,
  onSubmit,
  orders,
  productForm,
  products,
  setProductForm,
  userMap,
}) {
  return (
    <section className="grid gap-6 xl:grid-cols-[0.86fr_1.14fr]">
      <DashboardCard title="Store dashboard" subtitle={currentStore?.storeName}>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Ten san pham" value={productForm.name} onChange={(value) => setProductForm((prev) => ({ ...prev, name: value }))} />
            <Input label="Category" value={productForm.category} onChange={(value) => setProductForm((prev) => ({ ...prev, category: value }))} />
            <Input label="Gia" type="number" value={productForm.price} onChange={(value) => setProductForm((prev) => ({ ...prev, price: value }))} />
            <Input label="Ton kho" type="number" value={productForm.stock} onChange={(value) => setProductForm((prev) => ({ ...prev, stock: value }))} />
          </div>
          <Input label="Gradient accent" value={productForm.accent} onChange={(value) => setProductForm((prev) => ({ ...prev, accent: value }))} />
          <TextArea label="Mo ta" value={productForm.description} onChange={(value) => setProductForm((prev) => ({ ...prev, description: value }))} />
          <div className="flex flex-wrap gap-3">
            <button type="submit" className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              {editingProductId ? 'Cap nhat san pham' : 'Them san pham'}
            </button>
            {editingProductId ? (
              <button type="button" onClick={onCancelEdit} className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900">
                Huy sua
              </button>
            ) : null}
          </div>
        </form>
      </DashboardCard>

      <div className="space-y-6">
        <DashboardCard title="San pham cua store" subtitle="CRUD localStorage">
          <div className="space-y-3">
            {products.length ? (
              products.map((product) => (
                <div key={product.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-900">{product.name}</p>
                      <p className="mt-1 text-sm text-slate-500">{product.category} - {formatMoney(product.price)} - ton {product.stock}</p>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => onEdit(product)} className="rounded-xl bg-orange-100 px-3 py-2 text-xs font-semibold text-orange-700">Sua</button>
                      <button type="button" onClick={() => onDelete(product.id)} className="rounded-xl bg-rose-100 px-3 py-2 text-xs font-semibold text-rose-700">Xoa</button>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>
                </div>
              ))
            ) : (
              <EmptyState title="Chua co san pham" description="Store co the them san pham moi bang form ben trai." />
            )}
          </div>
        </DashboardCard>

        <DashboardCard title="Khach da mua" subtitle="Store xem user da thanh toan">
          <div className="space-y-3">
            {orders.length ? (
              orders.map((order) => (
                <div key={order.id} className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{userMap[order.userId]?.fullName || 'Unknown user'}</p>
                      <p className="mt-1 text-sm text-slate-500">{userMap[order.userId]?.email}</p>
                    </div>
                    <div className="text-right text-sm text-slate-600">
                      <p>{formatMoney(order.total)}</p>
                      <p>x{order.quantity}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState title="Chua co don hang" description="Khi user checkout, lich su mua se hien tai day." />
            )}
          </div>
        </DashboardCard>
      </div>
    </section>
  )
}

export default StoreDashboard
