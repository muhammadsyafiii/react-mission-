import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Logo from './components/Logo'

export default function App() {
  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="font-bold">React Mission</span>
          </div>
          <div className="flex items-center gap-4">
            <NavLink to="/" className={({isActive}) => isActive ? 'text-brand font-semibold' : 'text-gray-700 hover:text-brand'}>Home</NavLink>
            <NavLink to="/login" className={({isActive}) => isActive ? 'text-brand font-semibold' : 'text-gray-700 hover:text-brand'}>Login</NavLink>
            <NavLink to="/register" className={({isActive}) => isActive ? 'text-brand font-semibold' : 'text-gray-700 hover:text-brand'}>Register</NavLink>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} React Mission</footer>
    </div>
  )
}
