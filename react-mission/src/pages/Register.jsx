import { useState } from 'react'
import Card from '../components/Card'
import InputField from '../components/InputField'
import Button from '../components/Button'
import FormDivider from '../components/FormDivider'
import { Link, useNavigate } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (form.name.length < 3) return setError('Nama minimal 3 karakter.')
    if (!form.email.includes('@')) return setError('Email tidak valid.')
    if (form.phone.length < 9) return setError('No HP tidak valid.')
    if (form.password.length < 6) return setError('Password minimal 6 karakter.')
    navigate('/login')
  }

  return (
    <section className="py-8">
      <Card title="Daftar Akun" subtitle="Buat akun baru untuk mengakses fitur.">
        <form onSubmit={onSubmit} className="space-y-4">
          <InputField label="Nama Lengkap" name="name" placeholder="Nama lengkap" value={form.name} onChange={onChange} />
          <InputField label="Email" type="email" name="email" placeholder="nama@email.com" value={form.email} onChange={onChange} />
          <InputField label="No HP" type="tel" name="phone" placeholder="08xxxxxxxxxx" value={form.phone} onChange={onChange} />
          <InputField label="Kata Sandi" type="password" name="password" placeholder="Minimal 6 karakter" value={form.password} onChange={onChange} />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit">Daftar</Button>
          <FormDivider text="atau daftar cepat" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button variant="outline">Daftar dengan Google</Button>
            <Button variant="outline">Daftar dengan GitHub</Button>
          </div>
        </form>
        <div className="pt-4 text-sm text-center">
          Sudah punya akun? <Link to="/login" className="link font-semibold">Masuk</Link>
        </div>
      </Card>
    </section>
  )
}
