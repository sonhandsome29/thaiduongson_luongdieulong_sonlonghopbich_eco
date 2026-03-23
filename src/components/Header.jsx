import { AvatarIcon, SearchIcon } from './icons'
import { MenuButton } from './ui'

function Header({
  activePanel,
  currentUser,
  loginAdminDemo,
  menuOpen,
  onLogout,
  onOpenAuth,
  search,
  session,
  setActivePanel,
  setMenuOpen,
  setSearch,
}) {
  return (
    <>
      <div className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 text-sm sm:px-6 lg:px-8">
          <p className="max-w-2xl text-xs text-white/80 sm:text-sm">
            Base ecommerce React + Tailwind cho 3 luong admin, store, user. Admin demo: <span className="font-semibold">admin@exclusive.local / admin123</span>
          </p>
          <button
            type="button"
            onClick={loginAdminDemo}
            className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold transition hover:border-orange-300 hover:text-orange-200"
          >
            Admin demo
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-slate-950">Exclusive Flow</p>
            <p className="text-sm text-slate-500">Tailwind base cho localStorage CRUD, auth va dashboard theo role.</p>
          </div>

          <div className="flex flex-1 flex-col gap-3 lg:max-w-2xl lg:flex-row lg:items-center">
            <label className="flex h-12 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 shadow-sm shadow-slate-200/60">
              <SearchIcon className="h-5 w-5 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Tim san pham, category..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </label>

            <div className="flex items-center gap-3 self-end lg:self-auto">
              <PanelTabs activePanel={activePanel} session={session} setActivePanel={setActivePanel} />

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-200"
                >
                  <AvatarIcon className="h-5 w-5" />
                </button>

                {menuOpen ? (
                  <div className="absolute right-0 top-14 w-72 rounded-3xl border border-slate-200 bg-white p-3 shadow-float">
                    {session && currentUser ? (
                      <div className="space-y-3">
                        <div className="rounded-2xl bg-slate-50 p-4">
                          <p className="font-semibold text-slate-900">
                            {session.role === 'store' ? currentUser.storeName : currentUser.fullName}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">{currentUser.email}</p>
                          <p className="mt-2 inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">
                            {session.role}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={onLogout}
                          className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                        >
                          Dang xuat
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <MenuButton label="Dang nhap" onClick={() => onOpenAuth('login', 'user')} />
                        <MenuButton label="Tao tai khoan" onClick={() => onOpenAuth('register', 'user')} />
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

function PanelTabs({ activePanel, session, setActivePanel }) {
  const tabs = ['overview', 'admin', 'store', 'user']

  return (
    <div className="hidden rounded-2xl border border-slate-200 bg-white p-1.5 lg:flex">
      {tabs.map((tab) => {
        const disabled = tab !== 'overview' && session?.role !== tab
        return (
          <button
            key={tab}
            type="button"
            disabled={disabled}
            onClick={() => setActivePanel(tab)}
            className={[
              'rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] transition',
              activePanel === tab ? 'bg-slate-950 text-white' : 'text-slate-500',
              disabled ? 'cursor-not-allowed opacity-40' : 'hover:text-slate-950',
            ].join(' ')}
          >
            {tab}
          </button>
        )
      })}
    </div>
  )
}

export default Header
