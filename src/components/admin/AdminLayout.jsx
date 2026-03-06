import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, ShoppingBag, BookOpen, Users, LogOut, ArrowLeft, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true, color: '#a855f7' },
  { to: '/admin/produtos', icon: ShoppingBag, label: 'Produtos', color: '#00e5ff' },
  { to: '/admin/blog', icon: BookOpen, label: 'Blog', color: '#ff2d9b' },
  { to: '/admin/usuarios', icon: Users, label: 'Usuários', color: '#ff9900' },
]

function Sidebar({ onClose }) {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()
  async function handleSignOut() { await signOut(); navigate('/') }

  return (
    <aside style={{ width: 240, background: 'rgba(5,5,5,0.98)', borderRight: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 12 }}>
          <img src="/logo.png" alt="LB" style={{ width: 30, height: 30, borderRadius: 6, objectFit: 'cover' }} />
          <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'white', fontSize: 15 }}>Admin</span>
        </Link>
        <p style={{ fontSize: 12, color: '#505050', fontFamily: 'Fira Code, monospace' }}>Olá, {profile?.name?.split(' ')[0] || 'Admin'}</p>
      </div>

      <nav style={{ flex: 1, padding: '16px 12px' }}>
        {navItems.map(({ to, icon: Icon, label, end, color }) => (
          <NavLink key={to} to={to} end={end} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', borderRadius: 10,
            fontSize: 14, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: isActive ? 600 : 400,
            textDecoration: 'none', marginBottom: 4, transition: 'all 0.2s',
            color: isActive ? color : '#707070',
            background: isActive ? `${color}18` : 'transparent',
            boxShadow: isActive ? `0 0 12px ${color}22` : 'none',
          })}>
            <Icon size={17} /> {label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', fontSize: 13, color: '#505050', textDecoration: 'none', borderRadius: 10, fontFamily: 'Plus Jakarta Sans, sans-serif', transition: 'all 0.2s', marginBottom: 4 }}
          onMouseEnter={e => { e.currentTarget.style.color='white'; e.currentTarget.style.background='rgba(255,255,255,0.05)'; }}
          onMouseLeave={e => { e.currentTarget.style.color='#505050'; e.currentTarget.style.background='transparent'; }}>
          <ArrowLeft size={15} /> Ver site
        </Link>
        <button onClick={handleSignOut} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', fontSize: 13, color: '#f87171', background: 'none', border: 'none', cursor: 'pointer', borderRadius: 10, width: '100%', textAlign: 'left', fontFamily: 'Plus Jakarta Sans, sans-serif', transition: 'all 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background='rgba(248,113,113,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background='transparent'}>
          <LogOut size={15} /> Sair
        </button>
      </div>
    </aside>
  )
}

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <div style={{ minHeight: '100vh', background: '#050505', display: 'flex' }}>
      <div className="hidden lg:flex" style={{ flexShrink: 0, position: 'sticky', top: 0, height: '100vh' }}>
        <Sidebar />
      </div>
      {sidebarOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50 }} className="lg:hidden">
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }} onClick={() => setSidebarOpen(false)} />
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 240 }}><Sidebar /></div>
        </div>
      )}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div className="lg:hidden" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', height: 56, borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(5,5,5,0.95)' }}>
          <button onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none', color: '#707070', cursor: 'pointer' }}><Menu size={20} /></button>
          <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'white', fontSize: 16 }}>Admin</span>
        </div>
        <main style={{ flex: 1, padding: 'clamp(24px, 4vw, 40px)', overflowAuto: 'auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
