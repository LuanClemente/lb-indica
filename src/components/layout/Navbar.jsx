import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Heart, User, LogOut, ChevronDown, Settings, Zap } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const { user, profile, signOut, isAdmin } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  async function handleSignOut() {
    await signOut(); navigate('/'); setUserMenu(false)
  }

  const links = [
    { to: '/', label: 'Home' },
    { to: '/blog', label: 'Blog' },
    { to: '/produtos', label: 'Produtos' },
  ]

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      transition: 'all 0.4s',
      background: scrolled ? 'rgba(5,5,5,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
    }}>
      <nav style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <img src="/logo.png" alt="LB Indica" style={{ height: 36, width: 36, borderRadius: 8, objectFit: 'cover', filter: 'drop-shadow(0 0 8px rgba(255,45,155,0.4))' }} />
          <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 18, color: 'white' }}>
            LB <span style={{ background: 'linear-gradient(135deg, #ff2d9b, #a855f7, #00e5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Indica</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden md:flex">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}
              style={({ isActive }) => ({
                padding: '8px 16px', borderRadius: 10, fontSize: 14,
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 500,
                transition: 'all 0.2s', textDecoration: 'none',
                color: isActive ? '#c084fc' : 'rgba(255,255,255,0.6)',
                background: isActive ? 'rgba(168,85,247,0.12)' : 'transparent',
                boxShadow: isActive ? '0 0 12px rgba(168,85,247,0.15)' : 'none',
              })}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: 12 }}>
          {user ? (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setUserMenu(!userMenu)} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '7px 14px', borderRadius: 10,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#d0d0d0', fontSize: 14, cursor: 'pointer',
                transition: 'all 0.2s',
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              }}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #ff2d9b, #a855f7)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, color: 'white',
                }}>
                  {profile?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <span>{profile?.name?.split(' ')[0] || 'Usuário'}</span>
                <ChevronDown size={13} style={{ transition: 'transform 0.2s', transform: userMenu ? 'rotate(180deg)' : 'none' }} />
              </button>

              {userMenu && (
                <div style={{
                  position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                  width: 210,
                  background: 'rgba(15,15,15,0.95)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 14, padding: '6px 0',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                  backdropFilter: 'blur(20px)',
                  zIndex: 100,
                }}>
                  {isAdmin && (<>
                    <Link to="/admin" onClick={() => setUserMenu(false)} style={{
                      display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
                      fontSize: 13, color: '#c084fc', textDecoration: 'none', transition: 'background 0.2s',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                    }} onMouseEnter={e => e.currentTarget.style.background='rgba(168,85,247,0.1)'}
                       onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                      <Settings size={14} /> Painel Admin
                    </Link>
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', margin: '4px 0' }} />
                  </>)}
                  {[
                    { to: '/favoritos', icon: Heart, label: 'Favoritos' },
                    { to: '/perfil', icon: User, label: 'Meu Perfil' },
                  ].map(({ to, icon: Icon, label }) => (
                    <Link key={to} to={to} onClick={() => setUserMenu(false)} style={{
                      display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
                      fontSize: 13, color: '#a0a0a0', textDecoration: 'none', transition: 'all 0.2s',
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                    }} onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.05)'; e.currentTarget.style.color='white'; }}
                       onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#a0a0a0'; }}>
                      <Icon size={14} /> {label}
                    </Link>
                  ))}
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', margin: '4px 0' }} />
                  <button onClick={handleSignOut} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
                    fontSize: 13, color: '#f87171', background: 'none', border: 'none', cursor: 'pointer',
                    width: '100%', textAlign: 'left', transition: 'background 0.2s',
                    fontFamily: 'Plus Jakarta Sans, sans-serif',
                  }} onMouseEnter={e => e.currentTarget.style.background='rgba(248,113,113,0.08)'}
                     onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                    <LogOut size={14} /> Sair
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-ghost" style={{ fontSize: 14, textDecoration: 'none' }}>Entrar</Link>
              <Link to="/cadastro" className="btn-primary" style={{ fontSize: 14, textDecoration: 'none' }}>Criar conta</Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden" style={{
          background: 'none', border: 'none', color: '#a0a0a0', cursor: 'pointer', padding: 8,
        }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: 'rgba(5,5,5,0.97)', backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '16px 20px 20px',
        }} className="md:hidden">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                display: 'block', padding: '12px 16px', borderRadius: 10, fontSize: 15,
                fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 500, textDecoration: 'none',
                color: isActive ? '#c084fc' : '#a0a0a0',
                background: isActive ? 'rgba(168,85,247,0.1)' : 'transparent',
                marginBottom: 4,
              })}>
              {label}
            </NavLink>
          ))}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: 12, paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {user ? (
              <>
                {isAdmin && <Link to="/admin" onClick={() => setOpen(false)} className="btn-outline" style={{ textDecoration: 'none', justifyContent: 'center' }}>Admin</Link>}
                <button onClick={() => { handleSignOut(); setOpen(false); }} style={{ color: '#f87171', fontSize: 14, background: 'none', border: 'none', cursor: 'pointer', padding: '8px 0' }}>Sair</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="btn-outline" style={{ textDecoration: 'none', justifyContent: 'center' }}>Entrar</Link>
                <Link to="/cadastro" onClick={() => setOpen(false)} className="btn-primary" style={{ textDecoration: 'none', justifyContent: 'center' }}>Criar conta</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
