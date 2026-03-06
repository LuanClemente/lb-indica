import { Link } from 'react-router-dom'
import { Instagram, Youtube, Music2 } from 'lucide-react'

export default function Footer() {
  const socials = [
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/lbindica', color: '#fd1d1d', glow: 'rgba(253,29,29,0.4)' },
    { icon: Youtube,   label: 'YouTube',   href: 'https://youtube.com/@lbindica',  color: '#ff0000', glow: 'rgba(255,0,0,0.4)' },
    { icon: Music2,    label: 'TikTok',    href: 'https://tiktok.com/@lbindica',   color: '#00e5ff', glow: 'rgba(0,229,255,0.4)' },
  ]

  return (
    <footer style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '72px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48 }}>

          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 16 }}>
              <img src="/logo.png" alt="LB Indica" style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover', filter: 'drop-shadow(0 0 10px rgba(255,45,155,0.4))' }} />
              <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 18, color: 'white' }}>LB <span style={{ background: 'linear-gradient(135deg, #ff2d9b, #a855f7, #00e5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Indica</span></span>
            </Link>
            <p style={{ fontSize: 13, color: '#505050', fontFamily: 'Plus Jakarta Sans, sans-serif', lineHeight: 1.7, maxWidth: 260, marginBottom: 24 }}>
              Curadoria honesta de produtos. Testamos antes de indicar.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {socials.map(({ icon: Icon, label, href, color, glow }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#505050', transition: 'all 0.2s', textDecoration: 'none' }}
                  onMouseEnter={e => { e.currentTarget.style.color=color; e.currentTarget.style.borderColor=color+'66'; e.currentTarget.style.boxShadow=`0 0 16px ${glow}`; e.currentTarget.style.transform='scale(1.1)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color='#505050'; e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.boxShadow='none'; e.currentTarget.style.transform='scale(1)'; }}>
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, color: 'white', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20 }}>Navegação</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[{ to: '/', label: 'Home' }, { to: '/blog', label: 'Blog' }, { to: '/produtos', label: 'Produtos' }].map(({ to, label }) => (
                <li key={to}><Link to={to} style={{ color: '#505050', textDecoration: 'none', fontSize: 14, fontFamily: 'Plus Jakarta Sans, sans-serif', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color='#c084fc'} onMouseLeave={e => e.currentTarget.style.color='#505050'}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Affiliates */}
          <div>
            <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, color: 'white', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20 }}>Lojas</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[['Mercado Livre','#ffe600'], ['Shopee','#ff6a00'], ['AliExpress','#ff4444'], ['Amazon','#ff9900']].map(([name, color]) => (
                <li key={name}><span style={{ color, fontSize: 13, fontFamily: 'Fira Code, monospace', fontWeight: 500 }}>{name}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ marginTop: 60, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 12, color: '#3a3a3a', fontFamily: 'Fira Code, monospace' }}>© {new Date().getFullYear()} LB Indica. Feito com 🧡 no Brasil.</p>
          <p style={{ fontSize: 11, color: '#2a2a2a', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Links de afiliado — você não paga a mais.</p>
        </div>
      </div>
    </footer>
  )
}
