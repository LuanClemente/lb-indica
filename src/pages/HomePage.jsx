import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, BookOpen, ShoppingBag, Instagram, Youtube, Music2, ExternalLink, Sparkles, Star, Zap } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'

/* ── Floating 3D neon shapes (CSS only) ── */
function FloatingShape({ style, color, shape = 'circle', delay = 0 }) {
  const shapes = {
    circle: { borderRadius: '50%' },
    square: { borderRadius: '20%', transform: 'rotate(20deg)' },
    diamond: { borderRadius: '20%', transform: 'rotate(45deg)' },
    blob: { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
  }
  return (
    <div style={{
      position: 'absolute',
      background: color,
      boxShadow: `0 0 30px ${color}, 0 0 60px ${color}66`,
      animation: `float ${6 + delay}s ease-in-out ${delay}s infinite`,
      ...shapes[shape],
      ...style,
      pointerEvents: 'none',
    }} />
  )
}

function HeroSection() {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', paddingTop: 64 }}>

      {/* Dot grid */}
      <div className="dot-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />

      {/* Big glow orbs */}
      <div style={{ position: 'absolute', top: '15%', left: '10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,45,155,0.12) 0%, transparent 70%)', pointerEvents: 'none', animation: 'pulseGlow 5s ease-in-out infinite' }} />
      <div style={{ position: 'absolute', top: '10%', right: '5%', width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,255,0.1) 0%, transparent 70%)', pointerEvents: 'none', animation: 'pulseGlow 6s ease-in-out 2s infinite' }} />
      <div style={{ position: 'absolute', bottom: '20%', left: '40%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)', pointerEvents: 'none', animation: 'pulseGlow 7s ease-in-out 1s infinite' }} />

      {/* Floating shapes - left side */}
      <FloatingShape style={{ top: '20%', left: '5%', width: 60, height: 60 }} color="rgba(0,229,255,0.6)" shape="circle" delay={0} />
      <FloatingShape style={{ top: '55%', left: '3%', width: 35, height: 35 }} color="rgba(255,45,155,0.7)" shape="square" delay={1.5} />
      <FloatingShape style={{ top: '35%', left: '12%', width: 20, height: 20 }} color="rgba(255,230,0,0.8)" shape="circle" delay={3} />
      <FloatingShape style={{ bottom: '25%', left: '8%', width: 50, height: 50 }} color="rgba(168,85,247,0.6)" shape="diamond" delay={2} />

      {/* Floating shapes - right side */}
      <FloatingShape style={{ top: '18%', right: '8%', width: 70, height: 70 }} color="rgba(255,106,0,0.55)" shape="blob" delay={0.5} />
      <FloatingShape style={{ top: '45%', right: '5%', width: 40, height: 40 }} color="rgba(0,255,136,0.6)" shape="diamond" delay={2} />
      <FloatingShape style={{ top: '65%', right: '12%', width: 25, height: 25 }} color="rgba(0,229,255,0.8)" shape="circle" delay={1} />
      <FloatingShape style={{ bottom: '30%', right: '6%', width: 55, height: 55 }} color="rgba(255,45,155,0.5)" shape="square" delay={3.5} />
      <FloatingShape style={{ top: '28%', right: '22%', width: 18, height: 18 }} color="rgba(255,230,0,0.9)" shape="circle" delay={4} />

      {/* Diagonal line decorations */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.15 }}>
        <defs>
          <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff2d9b" stopOpacity="0" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
            <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ff2d9b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M -50 300 Q 400 100 900 500 Q 1300 800 1500 400" stroke="url(#lineGrad1)" strokeWidth="1.5" fill="none" strokeDasharray="8 12" />
        <path d="M 1500 200 Q 1000 400 500 250 Q 100 100 -100 350" stroke="url(#lineGrad2)" strokeWidth="1" fill="none" strokeDasharray="5 15" />
      </svg>

      {/* Bottom fade */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 200, background: 'linear-gradient(to top, #050505, transparent)', pointerEvents: 'none' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>

        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 100, padding: '6px 16px', marginBottom: 32,
          fontSize: 13, fontFamily: 'Fira Code, monospace', color: '#a0a0a0',
          animation: 'fadeIn 0.7s ease forwards',
        }}>
          <Sparkles size={13} style={{ color: '#ff2d9b' }} />
          Curadoria de Produtos & Ofertas
          <Star size={11} style={{ color: '#ffe600' }} />
        </div>

        <h1 style={{
          fontFamily: 'Outfit, sans-serif', fontWeight: 900, lineHeight: 1,
          fontSize: 'clamp(48px, 10vw, 96px)',
          color: 'white', marginBottom: 8,
          animation: 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both',
        }}>
          Produtos
        </h1>
        <h1 style={{
          fontFamily: 'Outfit, sans-serif', fontWeight: 900, lineHeight: 1,
          fontSize: 'clamp(48px, 10vw, 96px)',
          background: 'linear-gradient(135deg, #ff2d9b 0%, #a855f7 50%, #00e5ff 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: 32,
          animation: 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s both',
          backgroundSize: '200% auto',
        }}>
          que valem a pena.
        </h1>

        <p style={{
          fontSize: 'clamp(15px, 2vw, 19px)', color: '#707070',
          fontFamily: 'Plus Jakarta Sans, sans-serif', lineHeight: 1.7,
          maxWidth: 560, margin: '0 auto 48px',
          animation: 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.3s both',
        }}>
          Testamos, usamos e indicamos com honestidade. Resenhas reais, vídeos e os melhores links das maiores lojas do Brasil.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', animation: 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.4s both' }}>
          <Link to="/produtos" className="btn-primary" style={{ textDecoration: 'none', fontSize: 15, padding: '14px 32px' }}>
            Ver Produtos <ArrowRight size={17} />
          </Link>
          <Link to="/blog" className="btn-outline" style={{ textDecoration: 'none', fontSize: 15, padding: '13px 32px' }}>
            Ler o Blog <BookOpen size={17} />
          </Link>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 'clamp(24px, 6vw, 64px)',
          marginTop: 72, animation: 'fadeIn 1s ease 0.6s both',
        }}>
          {[
            { value: '100+', label: 'Produtos', color: '#ff2d9b' },
            { value: '50+', label: 'Artigos', color: '#a855f7' },
            { value: '4', label: 'Lojas', color: '#00e5ff' },
          ].map(({ value, label, color }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 'clamp(26px, 4vw, 36px)', color, textShadow: `0 0 20px ${color}99` }}>{value}</div>
              <div style={{ fontSize: 12, color: '#505050', fontFamily: 'Fira Code, monospace', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        animation: 'float 2.5s ease-in-out infinite',
      }}>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, transparent, rgba(168,85,247,0.6))' }} />
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 10px #a855f7' }} />
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-18px) rotate(3deg); } }
        @keyframes pulseGlow { 0%,100% { opacity: 0.3; } 50% { opacity: 0.8; } }
      `}</style>
    </section>
  )
}

function ProductCard({ product }) {
  const platforms = product.affiliate_links || []
  return (
    <Link to={`/produtos/${product.slug}`} className="card-hover" style={{ display: 'block', textDecoration: 'none', overflow: 'hidden' }}>
      <div style={{ aspectRatio: '1/1', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', position: 'relative' }}>
        {product.image_url
          ? <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
              onMouseEnter={e => e.currentTarget.style.transform='scale(1.07)'}
              onMouseLeave={e => e.currentTarget.style.transform='scale(1)'} />
          : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShoppingBag size={40} style={{ color: '#3a3a3a' }} /></div>
        }
        {product.featured && (
          <div style={{ position: 'absolute', top: 10, right: 10, background: 'linear-gradient(135deg, #ff2d9b, #a855f7)', color: 'white', fontSize: 10, fontWeight: 700, fontFamily: 'Fira Code, monospace', padding: '3px 8px', borderRadius: 6, boxShadow: '0 0 15px rgba(255,45,155,0.5)' }}>★ TOP</div>
        )}
      </div>
      <div style={{ padding: '14px 16px' }}>
        {product.category && <span className="tag" style={{ marginBottom: 8, display: 'inline-block' }}>{product.category}</span>}
        <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, color: 'white', fontSize: 13, lineHeight: 1.4, marginBottom: 8, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.name}
        </h3>
        {product.estimated_price && (
          <div style={{ fontFamily: 'Fira Code, monospace', fontWeight: 700, fontSize: 13, color: '#00e5ff', textShadow: '0 0 12px rgba(0,229,255,0.5)', marginBottom: 10 }}>
            R$ {Number(product.estimated_price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
        )}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {platforms.slice(0,3).map(l => (
            <span key={l.platform} className={`badge-platform platform-${l.platform?.toLowerCase().replace(/\s/g,'')}`}>{l.platform}</span>
          ))}
        </div>
      </div>
    </Link>
  )
}

function BlogCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="card-hover" style={{ display: 'flex', gap: 16, padding: 18, textDecoration: 'none', alignItems: 'flex-start' }}>
      {post.cover_url && (
        <div style={{ width: 76, height: 76, borderRadius: 10, overflow: 'hidden', flexShrink: 0, background: 'rgba(255,255,255,0.04)' }}>
          <img src={post.cover_url} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        {post.category && <span className="tag" style={{ marginBottom: 8, display: 'inline-block' }}>{post.category}</span>}
        <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, color: 'white', fontSize: 14, lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {post.title}
        </h3>
        <p style={{ fontSize: 12, color: '#505050', fontFamily: 'Fira Code, monospace', marginTop: 6 }}>
          {formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: ptBR })}
        </p>
      </div>
    </Link>
  )
}

function SocialsSection() {
  const socials = [
    { icon: Instagram, label: 'Instagram', handle: '@lbindica', href: 'https://instagram.com/lbindica', desc: 'Fotos, stories e Reels com dicas rápidas.', from: '#fd1d1d', to: '#833ab4', glow: 'rgba(253,29,29,0.3)' },
    { icon: Youtube, label: 'YouTube', handle: '@lbindica', href: 'https://youtube.com/@lbindica', desc: 'Unboxings, reviews completas e comparativos.', from: '#ff0000', to: '#cc0000', glow: 'rgba(255,0,0,0.3)' },
    { icon: Music2, label: 'TikTok', handle: '@lbindica', href: 'https://tiktok.com/@lbindica', desc: 'Vídeos curtos com as melhores indicações.', from: '#00e5ff', to: '#ff2d9b', glow: 'rgba(0,229,255,0.25)' },
  ]
  return (
    <section style={{ padding: '100px 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ marginBottom: 52 }}>
          <p style={{ fontFamily: 'Fira Code, monospace', fontSize: 12, color: '#a855f7', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, textShadow: '0 0 20px rgba(168,85,247,0.5)' }}>Redes Sociais</p>
          <h2 className="section-title">Me siga e fique por dentro</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {socials.map(({ icon: Icon, label, handle, href, desc, from, to, glow }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <div className="card" style={{ padding: 28, transition: 'all 0.3s', cursor: 'pointer', height: '100%' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow=`0 0 30px ${glow}, 0 20px 50px rgba(0,0,0,0.4)`; e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.borderColor=`${glow.replace('0.3','0.4')}`; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow='none'; e.currentTarget.style.transform='none'; e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: `linear-gradient(135deg, ${from}, ${to})`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, boxShadow: `0 0 20px ${glow}` }}>
                  <Icon size={22} style={{ color: 'white' }} />
                </div>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'white', fontSize: 18, marginBottom: 4 }}>{label}</h3>
                <p style={{ fontFamily: 'Fira Code, monospace', fontSize: 12, color: '#707070', marginBottom: 12 }}>{handle}</p>
                <p style={{ fontSize: 14, color: '#707070', lineHeight: 1.6, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 18, fontSize: 12, fontFamily: 'Fira Code, monospace', color: '#505050' }}>
                  Seguir <ExternalLink size={11} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  const { user } = useAuth()
  const [products, setProducts] = useState([])
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      supabase.from('products').select('*').eq('published', true).order('created_at', { ascending: false }).limit(5),
      supabase.from('blog_posts').select('*').eq('published', true).order('created_at', { ascending: false }).limit(3),
    ]).then(([{ data: prods }, { data: blgs }]) => {
      setProducts(prods || []); setPosts(blgs || []); setLoading(false)
    })
  }, [])

  return (
    <>
      <Helmet><title>LB Indica — Curadoria de Produtos & Ofertas</title></Helmet>
      <HeroSection />

      {/* Latest Products */}
      <section style={{ padding: '100px 0', background: 'rgba(255,255,255,0.01)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontFamily: 'Fira Code, monospace', fontSize: 12, color: '#00e5ff', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, textShadow: '0 0 20px rgba(0,229,255,0.5)' }}>Novidades</p>
              <h2 className="section-title">Produtos recentes</h2>
            </div>
            <Link to="/produtos" className="btn-ghost" style={{ textDecoration: 'none', color: '#00e5ff' }}>
              Ver todos <ArrowRight size={15} />
            </Link>
          </div>
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
              {[...Array(5)].map((_, i) => (
                <div key={i} className="card" style={{ animation: 'pulse 1.5s infinite' }}>
                  <div style={{ aspectRatio: '1/1', background: 'rgba(255,255,255,0.04)' }} />
                  <div style={{ padding: 16 }}><div style={{ height: 12, background: 'rgba(255,255,255,0.05)', borderRadius: 6, marginBottom: 8, width: '60%' }} /><div style={{ height: 16, background: 'rgba(255,255,255,0.05)', borderRadius: 6 }} /></div>
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '64px 0', color: '#3a3a3a' }}>
              <ShoppingBag size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
              <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Produtos em breve!</p>
            </div>
          )}
        </div>
      </section>

      {/* Latest Blog */}
      <section style={{ padding: '100px 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ fontFamily: 'Fira Code, monospace', fontSize: 12, color: '#ff2d9b', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, textShadow: '0 0 20px rgba(255,45,155,0.5)' }}>Blog</p>
              <h2 className="section-title">Últimas do blog</h2>
            </div>
            <Link to="/blog" className="btn-ghost" style={{ textDecoration: 'none', color: '#ff2d9b' }}>
              Ver todos <ArrowRight size={15} />
            </Link>
          </div>
          {!loading && posts.length > 0 ? (
            <div style={{ maxWidth: 640 }}>
              {posts.map(p => <div key={p.id} style={{ marginBottom: 12 }}><BlogCard post={p} /></div>)}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '64px 0', color: '#3a3a3a' }}>
              <BookOpen size={40} style={{ margin: '0 auto 16px', opacity: 0.2 }} />
              <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>Artigos em breve!</p>
            </div>
          )}
        </div>
      </section>

      <SocialsSection />

      {!user && (
      <section style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="card" style={{ padding: 'clamp(40px, 8vw, 72px)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,45,155,0.06), rgba(168,85,247,0.06), rgba(0,229,255,0.04))', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,45,155,0.15), transparent)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: -40, left: -40, width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,255,0.12), transparent)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <Zap size={36} style={{ color: '#a855f7', margin: '0 auto 24px', filter: 'drop-shadow(0 0 12px rgba(168,85,247,0.7))' }} />
              <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 'clamp(26px, 5vw, 40px)', color: 'white', marginBottom: 16, lineHeight: 1.2 }}>
                Não perca nenhuma indicação
              </h2>
              <p style={{ color: '#707070', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 16, maxWidth: 440, margin: '0 auto 36px', lineHeight: 1.7 }}>
                Crie sua conta grátis. Salve favoritos, comente nos artigos e fique sempre atualizado.
              </p>
              <Link to="/cadastro" className="btn-primary" style={{ textDecoration: 'none', fontSize: 15, padding: '14px 36px' }}>
                Criar conta grátis <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  )
}
