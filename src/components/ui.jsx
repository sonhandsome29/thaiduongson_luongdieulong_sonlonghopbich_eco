export function DashboardCard({ title, subtitle, children }) {
  return (
    <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/80 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">Dashboard</p>
      <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="font-display text-3xl font-bold tracking-tight text-slate-950">{title}</h3>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export function StatBox({ label, value }) {
  return (
    <div className="rounded-[24px] bg-slate-50 p-5">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{label}</p>
      <p className="mt-2 font-display text-4xl font-bold text-slate-950">{value}</p>
    </div>
  )
}

export function GuideCard({ title, description }) {
  return (
    <div className="rounded-[28px] bg-slate-50 p-5 text-left">
      <p className="font-display text-2xl font-bold text-slate-950">{title}</p>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
    </div>
  )
}

export function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
      <p className="font-semibold text-slate-900">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  )
}

export function MenuButton({ label, onClick }) {
  return (
    <button type="button" onClick={onClick} className="w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-950">
      {label}
    </button>
  )
}

export function Input({ label, type = 'text', value, onChange }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-slate-600">{label}</span>
      <input
        required
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-orange-300 focus:bg-white"
      />
    </label>
  )
}

export function TextArea({ label, value, onChange }) {
  return (
    <label className="block space-y-2 sm:col-span-2">
      <span className="text-sm font-semibold text-slate-600">{label}</span>
      <textarea
        required
        rows="4"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:bg-white"
      />
    </label>
  )
}
