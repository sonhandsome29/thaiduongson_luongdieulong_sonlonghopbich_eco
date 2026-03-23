import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import useEcommerceStore from '../hooks/useEcommerceStore'

const loginRoles = ['admin', 'store', 'user']
const registerRoles = ['user', 'store']

function AuthPage({ mode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const store = useEcommerceStore()
  const [form, setForm] = useState({
    fullName: '',
    storeName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    description: '',
  })

  const isRegister = mode === 'register'
  const roles = isRegister ? registerRoles : loginRoles
  const activeRole = useMemo(() => {
    if (roles.includes(store.authState.role)) return store.authState.role
    return roles[0]
  }, [roles, store.authState.role])

  useEffect(() => {
    store.onOpenAuth(mode, roles[0])
  }, [mode])

  useEffect(() => {
    if (store.session) {
      navigate('/dashboard', { replace: true, state: { from: location.pathname } })
    }
  }, [location.pathname, navigate, store.session])

  return (
    <div className="min-h-screen bg-white">
      <AuthTopBar />
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-[1170px] items-center justify-between px-4 py-10 md:px-6 xl:px-0">
          <Link to="/" className="font-display text-2xl font-bold">Exclusive</Link>
          <nav className="hidden items-center gap-8 text-sm text-black/80 md:flex">
            <Link to="/">Home</Link>
            <a href="/">Contact</a>
            <a href="/">About</a>
            <Link to="/register">Sign Up</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1305px] items-center gap-12 px-4 py-[60px] md:px-6 lg:grid-cols-[1.1fr_0.9fr] xl:px-0">
        <div className="overflow-hidden bg-[#cbe4e8]">
          <div className="flex min-h-[580px] items-center justify-center">
            <AuthArtwork />
          </div>
        </div>

        <div className="mx-auto w-full max-w-[371px]">
          <h1 className="font-display text-4xl font-medium tracking-[0.04em] text-black">
            {isRegister ? 'Create an account' : 'Log in to Exclusive'}
          </h1>
          <p className="mt-6 text-base text-black/80">
            {isRegister ? 'Enter your details below' : 'Enter your details below'}
          </p>

          {store.message ? (
            <div className="mt-6 rounded border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {store.message}
            </div>
          ) : null}

          <form
            className="mt-12 space-y-10"
            onSubmit={(event) => {
              event.preventDefault()
              store.handleAuthSubmit(form)
            }}
          >
            <FieldSelect label="Role" options={roles} value={activeRole} onChange={store.setAuthRole} />

            {isRegister ? (
              <>
                {activeRole === 'store' ? (
                  <>
                    <Field label="Owner name" value={form.fullName} onChange={(value) => setForm((prev) => ({ ...prev, fullName: value }))} />
                    <Field label="Store name" value={form.storeName} onChange={(value) => setForm((prev) => ({ ...prev, storeName: value }))} />
                  </>
                ) : (
                  <Field label="Name" value={form.fullName} onChange={(value) => setForm((prev) => ({ ...prev, fullName: value }))} />
                )}
              </>
            ) : null}

            <Field label={isRegister ? 'Email or Phone Number' : 'Email or Phone Number'} value={form.email} onChange={(value) => setForm((prev) => ({ ...prev, email: value }))} />
            <Field label="Password" type="password" value={form.password} onChange={(value) => setForm((prev) => ({ ...prev, password: value }))} />

            {isRegister ? (
              <>
                <Field label="Phone" value={form.phone} onChange={(value) => setForm((prev) => ({ ...prev, phone: value }))} />
                {activeRole === 'store' ? (
                  <Field label="Store description" value={form.description} onChange={(value) => setForm((prev) => ({ ...prev, description: value }))} />
                ) : (
                  <Field label="Address" value={form.address} onChange={(value) => setForm((prev) => ({ ...prev, address: value }))} />
                )}
              </>
            ) : null}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <button className="flex h-14 items-center justify-center bg-[#db4444] px-12 text-base font-medium text-white" type="submit">
                {isRegister ? 'Create Account' : 'Log In'}
              </button>
              {isRegister ? (
                <button className="flex h-14 items-center justify-center gap-3 border border-black/40 px-8 text-base font-medium" type="button">
                  <GoogleIcon /> Sign up with Google
                </button>
              ) : (
                <button className="text-sm text-[#db4444]" type="button">Forget Password?</button>
              )}
            </div>
          </form>

          <div className="mt-8 flex items-center justify-center gap-4 text-base text-black/70">
            <span>{isRegister ? 'Already have account?' : "Don't have an account?"}</span>
            <Link className="border-b border-black/40 pb-1 font-medium text-black" to={isRegister ? '/login' : '/register'}>
              {isRegister ? 'Log in' : 'Sign up'}
            </Link>
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  )
}

function AuthTopBar() {
  return (
    <div className="bg-black text-white">
      <div className="mx-auto flex max-w-[1170px] items-center justify-center gap-4 px-4 py-3 text-center text-[12px] md:px-6 xl:px-0">
        <p className="flex-1 text-white/90">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <span className="font-semibold underline underline-offset-2">ShopNow</span>
        </p>
        <button className="hidden items-center gap-1 text-white md:inline-flex">English</button>
      </div>
    </div>
  )
}

function Field({ label, onChange, type = 'text', value }) {
  return (
    <label className="block border-b border-black/30 pb-2">
      <input
        required
        className="w-full bg-transparent text-base outline-none placeholder:text-black/40"
        onChange={(event) => onChange(event.target.value)}
        placeholder={label}
        type={type}
        value={value}
      />
    </label>
  )
}

function FieldSelect({ label, onChange, options, value }) {
  return (
    <label className="block border-b border-black/30 pb-2">
      <div className="mb-2 text-sm text-black/50">{label}</div>
      <select className="w-full bg-transparent text-base capitalize outline-none" onChange={(event) => onChange(event.target.value)} value={value}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

function AuthArtwork() {
  return (
    <svg width="805" height="781" viewBox="0 0 805 781" fill="none" className="max-h-[580px] w-full max-w-[640px]">
      <rect x="245" y="92" width="177" height="364" rx="18" fill="#f6f6f6" stroke="#7c8792" strokeWidth="8" />
      <rect x="259" y="116" width="149" height="298" rx="10" fill="#2d3136" />
      <circle cx="334" cy="436" r="12" stroke="#7c8792" strokeWidth="4" />
      <path d="M86 458h305l-34 108H118L86 458z" fill="#f2f2f2" stroke="#9ca3af" strokeWidth="8" />
      <circle cx="156" cy="596" r="28" fill="#374151" />
      <circle cx="337" cy="596" r="28" fill="#374151" />
      <path d="M96 396l-40-66M88 383L44 403" stroke="#9ca3af" strokeWidth="8" strokeLinecap="round" />
      <path d="M207 480L170 625M302 480l34 145" stroke="#9ca3af" strokeWidth="8" strokeLinecap="round" />
      <path d="M138 620l-46 58" stroke="#9ca3af" strokeWidth="8" strokeLinecap="round" />
      <path d="M349 620l59 47" stroke="#9ca3af" strokeWidth="8" strokeLinecap="round" />
      <path d="M120 690h110l-18 52H102l18-52z" fill="#f3b3db" />
      <path d="M124 686h102l-8-22H132l-8 22z" fill="#df8ec5" />
    </svg>
  )
}

function GoogleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M21.8 12.23c0-.73-.06-1.25-.19-1.8H12v3.48h5.65c-.11.87-.72 2.19-2.08 3.07l-.02.12 3.02 2.29.21.02c1.92-1.74 3.02-4.31 3.02-7.18z" fill="#4285F4" />
      <path d="M12 22c2.76 0 5.08-.89 6.77-2.42l-3.22-2.43c-.86.59-2.01 1-3.55 1-2.7 0-4.99-1.74-5.81-4.15l-.12.01-3.14 2.38-.04.11C4.57 19.72 8.02 22 12 22z" fill="#34A853" />
      <path d="M6.19 14c-.22-.65-.35-1.35-.35-2.08s.13-1.43.34-2.08l-.01-.14-3.18-2.42-.1.05A9.82 9.82 0 002 11.92c0 1.57.37 3.05 1.03 4.42L6.19 14z" fill="#FBBC05" />
      <path d="M12 5.69c1.94 0 3.25.82 4 1.5l2.92-2.8C17.07 2.82 14.76 2 12 2 8.02 2 4.57 4.28 3.03 7.5l3.29 2.5C7 7.43 9.3 5.69 12 5.69z" fill="#EB4335" />
    </svg>
  )
}

function AuthFooter() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1170px] gap-10 px-4 py-20 md:grid-cols-2 md:px-6 lg:grid-cols-5 xl:px-0">
        <FooterColumn title="Exclusive" items={["Subscribe", 'Get 10% off your first order']} />
        <FooterColumn title="Support" items={['111 Bijoy sarani, Dhaka,', 'DH 1515, Bangladesh.', 'exclusive@gmail.com', '+88015-88888-9999']} />
        <FooterColumn title="Account" items={['My Account', 'Login / Register', 'Cart', 'Wishlist', 'Shop']} />
        <FooterColumn title="Quick Link" items={['Privacy Policy', 'Terms Of Use', 'FAQ', 'Contact']} />
        <FooterColumn title="Download App" items={['Save $3 with App New User Only', 'Google Play', 'App Store']} />
      </div>
      <div className="border-t border-white/15 py-4 text-center text-sm text-white/40">Copyright Rimel 2022. All right reserved</div>
    </footer>
  )
}

function FooterColumn({ items, title }) {
  return (
    <div>
      <h4 className="text-2xl font-semibold">{title}</h4>
      <div className="mt-6 space-y-4 text-base text-white/85">
        {items.map((item) => (
          <div key={item}>{item}</div>
        ))}
      </div>
    </div>
  )
}

export default AuthPage
