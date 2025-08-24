import { useMediaQuery } from 'react-responsive'

export default function Home() {
  const isMobile = useMediaQuery({ query: '(max-width: 640px)' })
  const isTablet = useMediaQuery({ query: '(min-width: 641px) and (max-width: 1024px)' })
  const isDesktop = useMediaQuery({ query: '(min-width: 1025px)' })

  return (
    <section className="grid gap-6 md:grid-cols-2 items-center">
      <div className="order-2 md:order-1 space-y-4">
        <h1 className="text-3xl md:text-4xl font-extrabold">Selamat Datang 🚀</h1>
        <p className="text-gray-600">
          Ini adalah homepage statis sebagai latihan ReactJS. Proyek ini menekankan slicing UI, reusable component,
          penggunaan props, dan desain responsif.
        </p>
        <ul className="list-disc pl-6 text-gray-700">
          <li>Reusable components (Button, Input, Card, Logo)</li>
          <li>Routing (Home, Login, Register)</li>
          <li>Responsive: Tailwind + react-responsive</li>
        </ul>
        <div className="text-sm text-gray-500">
          {isMobile && 'Terdeteksi perangkat: Mobile'}
          {isTablet && 'Terdeteksi perangkat: Tablet'}
          {isDesktop && 'Terdeteksi perangkat: Desktop'}
        </div>
      </div>
      <div className="order-1 md:order-2">
        <div className="relative aspect-video rounded-2xl bg-gradient-to-br from-brand/10 to-brand/30 flex items-center justify-center">
          <span className="text-5xl">✨</span>
        </div>
      </div>
    </section>
  )
}
