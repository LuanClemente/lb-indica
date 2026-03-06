import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Eye, EyeOff, UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    if (password.length < 6) { toast.error('Senha precisa ter pelo menos 6 caracteres'); return }
    setLoading(true)
    try {
      await signUp({ name, email, password })
      toast.success('Conta criada! Confirme seu email.')
      navigate('/')
    } catch (err) {
      if (err.message?.includes('already registered')) toast.error('Email já em uso')
      else toast.error('Erro ao criar conta')
    } finally { setLoading(false) }
  }

  return (
    <>
      <Helmet><title>Criar conta — LB Indica</title></Helmet>
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px 40px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '15%', right: '20%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,255,0.07), transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '20%', left: '15%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,45,155,0.07), transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 28 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg, #ff2d9b, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'white', fontSize: 14, boxShadow: '0 0 20px rgba(255,45,155,0.4)' }}>LB</div>
              <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 20, color: 'white' }}>LB <span style={{ background: 'linear-gradient(135deg, #ff2d9b, #a855f7, #00e5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Indica</span></span>
            </Link>
            <h1 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 28, color: 'white', marginBottom: 8 }}>Crie sua conta</h1>
            <p style={{ color: '#505050', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 15 }}>Grátis para sempre. Sem pegadinhas.</p>
          </div>

          <form onSubmit={handleSubmit} className="card" style={{ padding: 32 }}>
            {[
              { label: 'Nome', type: 'text', value: name, setter: setName, placeholder: 'Seu nome' },
              { label: 'Email', type: 'email', value: email, setter: setEmail, placeholder: 'seu@email.com' },
            ].map(({ label, type, value, setter, placeholder }) => (
              <div key={label} style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', color: '#707070', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: 8 }}>{label}</label>
                <input type={type} value={value} onChange={e => setter(e.target.value)} placeholder={placeholder} required className="input-field" />
              </div>
            ))}
            <div style={{ marginBottom: 28 }}>
              <label style={{ display: 'block', color: '#707070', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: 8 }}>Senha</label>
              <div style={{ position: 'relative' }}>
                <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres" required minLength={6} className="input-field" style={{ paddingRight: 48 }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#505050', cursor: 'pointer' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15 }}>
              {loading ? <div style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> : <><UserPlus size={16} /> Criar conta</>}
            </button>
          </form>

          <p style={{ textAlign: 'center', color: '#505050', fontSize: 14, marginTop: 24, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Já tem conta? <Link to="/login" style={{ color: '#c084fc', textDecoration: 'none', fontWeight: 500 }}>Entrar</Link>
          </p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </>
  )
}
