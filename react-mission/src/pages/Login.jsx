import { useState } from 'react'
import Card from '../components/Card'
import InputField from '../components/InputField'
import Button from '../components/Button'
import FormDivider from '../components/FormDivider'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = (e) => {
    e.preventDefault()
    setError('')
    // Dummy auth check
    if (!form.email.includes('@') || form.password.length < 6) {
      setError('Email harus valid dan password minimal 6 karakter.')
      return
    }
    navigate('/')
  }

  return (
    <section className="py-8">
      <Card title="Masuk" subtitle="Gunakan akun yang sudah terdaftar untuk melanjutkan.">
        <form onSubmit={onSubmit} className="space-y-4">
          <InputField label="Email" type="email" name="email" placeholder="nama@email.com" value={form.email} onChange={onChange} />
          <InputField label="Kata Sandi" type="password" name="password" placeholder="••••••••" value={form.password} onChange={onChange} />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit">Login</Button>
          <FormDivider text="atau" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button variant="outline">Masuk dengan Google</Button>
            <Button variant="outline">Masuk dengan GitHub</Button>
          </div>
        </form>
        <div className="pt-4 text-sm text-center">
          Belum punya akun? <Link to="/register" className="link font-semibold">Daftar</Link>
        </div>
      </Card>
    </section>
  )
}
