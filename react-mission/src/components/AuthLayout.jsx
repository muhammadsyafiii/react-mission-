export default function AuthLayout({ title, subtitle, children, side }) {
  return (
    <section className="grid gap-8 md:grid-cols-2 items-center min-h-[70vh]">
      <div className="order-2 md:order-1">{children}</div>
      <div className="order-1 md:order-2">
        <div className="relative aspect-video rounded-2xl bg-gradient-to-br from-brand/10 to-brand/30 flex items-center justify-center">
          <span className="text-5xl">✨</span>
        </div>
        {side}
      </div>
    </section>
  )
}
