export default function Card({ title, subtitle, children, footer }) {
  return (
    <div className="card w-full max-w-md mx-auto">
      {title && <h2 className="text-2xl font-bold mb-1">{title}</h2>}
      {subtitle && <p className="text-sm text-gray-500 mb-4">{subtitle}</p>}
      <div className="space-y-3">{children}</div>
      {footer && <div className="pt-4">{footer}</div>}
    </div>
  )
}
