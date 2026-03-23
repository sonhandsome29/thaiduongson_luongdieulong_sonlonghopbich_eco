import { GuideCard } from './ui'

function GuestGuide() {
  return (
    <section className="rounded-[32px] border border-dashed border-slate-300 bg-white/70 p-8 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">How to test</p>
      <h2 className="mt-3 font-display text-3xl font-bold text-slate-950">Thu nghiem tung luong ngay trong localStorage</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <GuideCard title="Admin" description="Bam Admin demo de xem stores, products va users." />
        <GuideCard title="Store" description="Mo avatar, tao tai khoan store hoac dang nhap store de CRUD san pham." />
        <GuideCard title="User" description="Mo avatar, tao user hoac dang nhap user de them gio hang, yeu thich va checkout." />
      </div>
    </section>
  )
}

export default GuestGuide
