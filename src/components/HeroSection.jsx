function HeroSection({ onOpenAuth, ordersCount, storesCount, userCount }) {
  const flows = [
    ['Admin', 'Xem stores, products, details va thong tin users.'],
    ['Store', 'CRUD san pham va xem khach da mua hang.'],
    ['User', 'Them gio hang, yeu thich va thanh toan tu localStorage.'],
  ]

  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="relative overflow-hidden rounded-[32px] bg-slate-950 px-6 py-8 text-white shadow-float sm:px-8 sm:py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.22),_transparent_28%)]" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-orange-200">
              3 role system
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Admin quan ly toan he thong, store CRUD san pham, user mua hang va thanh toan.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
              Base nay da co localStorage, dang ky dang nhap theo user/store, admin demo, gio hang, yeu thich, checkout va dashboard rieng cho tung luong.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth('register', 'user')}
                className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-50"
              >
                Tao user
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('register', 'store')}
                className="rounded-2xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-orange-300 hover:text-orange-200"
              >
                Tao store
              </button>
            </div>
          </div>

          <div className="grid w-full max-w-sm gap-4">
            <HeroMetric title="Stores" value={String(storesCount).padStart(2, '0')} note="Store them, sua, xoa san pham" />
            <HeroMetric title="Users" value={String(userCount).padStart(2, '0')} note="Mua hang, wishlist, cart, checkout" />
            <HeroMetric title="Orders" value={String(ordersCount).padStart(2, '0')} note="Admin va store deu xem duoc" />
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {flows.map(([title, description]) => (
          <div key={title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/70">
            <div className="flex items-center justify-between">
              <p className="font-display text-2xl font-bold text-slate-950">{title}</p>
              <div className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">
                Flow
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function HeroMetric({ title, value, note }) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
      <p className="text-sm uppercase tracking-[0.24em] text-white/50">{title}</p>
      <p className="mt-2 font-display text-4xl font-bold text-white">{value}</p>
      <p className="mt-2 text-sm text-white/70">{note}</p>
    </div>
  )
}

export default HeroSection
