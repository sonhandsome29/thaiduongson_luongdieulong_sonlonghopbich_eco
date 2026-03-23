import { useState } from 'react'
import { CloseIcon } from './icons'
import { Input, TextArea } from './ui'

const LOGIN_ROLES = ['user', 'store', 'admin']
const REGISTER_ROLES = ['user', 'store']

function AuthModal({ authState, onClose, onRoleChange, onSubmit }) {
  const [form, setForm] = useState({
    fullName: '',
    storeName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    description: '',
  })

  const isRegister = authState.mode === 'register'
  const isStore = authState.role === 'store'
  const roles = isRegister ? REGISTER_ROLES : LOGIN_ROLES

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-10">
      <div className="w-full max-w-xl rounded-[32px] bg-white p-6 shadow-float sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">{authState.mode}</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-slate-950">
              {isRegister ? 'Tao tai khoan' : 'Dang nhap'} Exclusive
            </h3>
          </div>
          <button type="button" onClick={onClose} className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:text-slate-900">
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit(form)
          }}
        >
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-600">Chon vai tro</span>
            <select
              value={authState.role}
              onChange={(event) => onRoleChange(event.target.value)}
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm capitalize outline-none transition focus:border-orange-300 focus:bg-white"
            >
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </label>

          {isRegister ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {isStore ? (
                <>
                  <Input label="Ten chu store" value={form.fullName} onChange={(value) => setForm((prev) => ({ ...prev, fullName: value }))} />
                  <Input label="Ten store" value={form.storeName} onChange={(value) => setForm((prev) => ({ ...prev, storeName: value }))} />
                </>
              ) : (
                <Input label="Ho va ten" value={form.fullName} onChange={(value) => setForm((prev) => ({ ...prev, fullName: value }))} />
              )}
              <Input label="Email" type="email" value={form.email} onChange={(value) => setForm((prev) => ({ ...prev, email: value }))} />
              <Input label="Mat khau" type="password" value={form.password} onChange={(value) => setForm((prev) => ({ ...prev, password: value }))} />
              <Input label="So dien thoai" value={form.phone} onChange={(value) => setForm((prev) => ({ ...prev, phone: value }))} />
              {isStore ? (
                <TextArea label="Mo ta store" value={form.description} onChange={(value) => setForm((prev) => ({ ...prev, description: value }))} />
              ) : (
                <TextArea label="Dia chi" value={form.address} onChange={(value) => setForm((prev) => ({ ...prev, address: value }))} />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <Input label="Email" type="email" value={form.email} onChange={(value) => setForm((prev) => ({ ...prev, email: value }))} />
              <Input label="Mat khau" type="password" value={form.password} onChange={(value) => setForm((prev) => ({ ...prev, password: value }))} />
            </div>
          )}

          <button type="submit" className="w-full rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            {isRegister ? 'Tao tai khoan' : 'Dang nhap'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AuthModal
