import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await signIn({ email, password })
      toast.success('Bem-vindo de volta!')
      navigate(from, { replace: true })
    } catch (err) {
      toast.error(err.message?.includes('Invalid') ? 'Email ou senha incorretos' : 'Erro ao entrar')
    } finally { setLoading(false) }
  }

  return (
    <>
      <Helmet><title>Entrar — LB Indica</title></Helmet>
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px 40px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '20%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,45,155,0.08), transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '15%', right: '15%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.08), transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 28 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg, #ff2d9b, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: 'white', fontSize: 14, boxShadow: '0 0 20px rgba(255,45,155,0.4)' }}>LB</div>
              <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 20, color: 'white' }}>LB <span style={{ background: 'linear-gradient(135deg, #ff2d9b, #a855f7, #00e5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Indica</span></span>
            </Link>
            <h1 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 28, color: 'white', marginBottom: 8 }}>Bem-vindo de volta</h1>
            <p style={{ color: '#505050', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 15 }}>Entre na sua conta para continuar</p>
          </div>

          <form onSubmit={handleSubmit} className="card" style={{ padding: 32 }}>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', color: '#707070', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: 8 }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" required className="input-field" />
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ display: 'block', color: '#707070', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: 8 }}>Senha</label>
              <div style={{ position: 'relative' }}>
                <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required className="input-field" style={{ paddingRight: 48 }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#505050', cursor: 'pointer' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15 }}>
              {loading ? <div style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> : <><LogIn size={16} /> Entrar</>}
            </button>
          </form>

          <p style={{ textAlign: 'center', color: '#505050', fontSize: 14, marginTop: 24, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Não tem conta?{' '}
            <Link to="/cadastro" style={{ color: '#c084fc', textDecoration: 'none', fontWeight: 500 }}>Criar conta grátis</Link>
          </p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </>
  )
}
