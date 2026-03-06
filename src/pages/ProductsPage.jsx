import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Search, X, ShoppingBag, SlidersHorizontal } from 'lucide-react'
import { supabase } from '../lib/supabase'

const FIXED_CATEGORIES = [
  { label: 'Todos',      value: '',         emoji: '✨' },
  { label: 'Gamer',      value: 'Gamer',    emoji: '🎮' },
  { label: 'Tech',       value: 'Tech',     emoji: '💻' },
  { label: 'Cozinha',    value: 'Cozinha',  emoji: '🍳' },
  { label: 'Cama e Banho', value: 'Cama e Banho', emoji: '🛁' },
  { label: 'Gadgets',    value: 'Gadgets',  emoji: '⚡' },
  { label: 'Geral',      value: 'Geral',    emoji: '🛍️' },
]

const PLATFORMS = ['Mercado Livre', 'Shopee', 'AliExpress', 'Amazon']

function ProductCard({ product }) {
  const platforms = product.affiliate_links || []
  return (
    <Link to={`/produtos/${product.slug}`} className="card-hover" style={{ display: 'block', textDecoration: 'none', overflow: 'hidden' }}>
      <div style={{ aspectRatio: '1/1', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', position: 'relative' }}>
        {product.image_url
          ? <img src={product.image_url} alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.07)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
          : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShoppingBag size={40} style={{ color: '#2a2a2a' }} />
            </div>
        }
        {product.featured && (
          <div style={{ position: 'absolute', top: 10, right: 10, background: 'linear-gradient(135deg, #ff2d9b, #a855f7)', color: 'white', fontSize: 10, fontWeight: 700, fontFamily: 'Fira Code, monospace', padding: '3px 8px', borderRadius: 6, boxShadow: '0 0 14px rgba(255,45,155,0.5)' }}>
            ★ TOP
          </div>
        )}
      </div>
      <div style={{ padding: '14px 16px' }}>
        {product.category && (
          <span className="tag" style={{ marginBottom: 8, display: 'inline-block' }}>{product.category}</span>
        )}
        <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, color: 'white', fontSize: 13, lineHeight: 1.4, marginBottom: 8, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.name}
        </h3>
        {product.summary && (
          <p style={{ fontSize: 12, color: '#505050', lineHeight: 1.5, marginBottom: 10, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {product.summary}
          </p>
        )}
        {product.estimated_price && (
          <div style={{ fontFamily: 'Fira Code, monospace', fontWeight: 700, fontSize: 13, color: '#00e5ff', textShadow: '0 0 12px rgba(0,229,255,0.5)', marginBottom: 10 }}>
            R$ {Number(product.estimated_price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
        )}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {platforms.slice(0, 3).map(l => (
            <span key={l.platform} className={`badge-platform platform-${l.platform?.toLowerCase().replace(/\s/g, '')}`}>
              {l.platform}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [platform, setPlatform] = useState('')
  const [showPlatformFilter, setShowPlatformFilter] = useState(false)

  useEffect(() => {
    supabase.from('products').select('*').eq('published', true).order('created_at', { ascending: false })
      .then(({ data }) => { setProducts(data || []); setFiltered(data || []); setLoading(false) })
  }, [])

  useEffect(() => {
    let result = products
    if (search) result = result.filter(p =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.summary?.toLowerCase().includes(search.toLowerCase())
    )
    if (category) result = result.filter(p => p.category === category)
    if (platform) result = result.filter(p =>
      (p.affiliate_links || []).some(l => l.platform === platform)
    )
    setFiltered(result)
  }, [search, category, platform, products])

  const clearAll = () => { setSearch(''); setCategory(''); setPlatform('') }
  const hasFilters = search || category || platform

  return (
    <>
      <Helmet>
        <title>Produtos — LB Indica</title>
        <meta name="description" content="Todos os produtos indicados com resenhas honestas e links de compra." />
      </Helmet>

      <div style={{ paddingTop: 96, paddingBottom: 80, minHeight: '100vh' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>

          {/* Header */}
          <div style={{ marginBottom: 48 }}>
            <p style={{ fontFamily: 'Fira Code, monospace', fontSize: 12, color: '#00e5ff', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12, textShadow: '0 0 20px rgba(0,229,255,0.5)' }}>
              Catálogo
            </p>
            <h1 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 'clamp(32px, 6vw, 52px)', color: 'white', marginBottom: 12 }}>
              Todos os produtos
            </h1>
            <p style={{ color: '#505050', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 15 }}>
              Produtos testados e indicados com honestidade.
            </p>
          </div>

          {/* Search bar */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 260 }}>
              <Search size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#505050', pointerEvents: 'none' }} />
              <input
                type="text" placeholder="Buscar produtos..."
                value={search} onChange={e => setSearch(e.target.value)}
                className="input-field" style={{ paddingLeft: 44 }}
              />
              {search && (
                <button onClick={() => setSearch('')} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#505050', cursor: 'pointer' }}>
                  <X size={14} />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowPlatformFilter(!showPlatformFilter)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '11px 18px', borderRadius: 12,
                background: showPlatformFilter ? 'rgba(168,85,247,0.15)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${showPlatformFilter ? 'rgba(168,85,247,0.4)' : 'rgba(255,255,255,0.08)'}`,
                color: showPlatformFilter ? '#c084fc' : '#707070',
                cursor: 'pointer', fontSize: 13, fontFamily: 'Plus Jakarta Sans, sans-serif',
                transition: 'all 0.2s',
              }}>
              <SlidersHorizontal size={15} />
              Loja
              {platform && <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#ff2d9b', boxShadow: '0 0 6px #ff2d9b' }} />}
            </button>
          </div>

          {/* Platform filter dropdown */}
          {showPlatformFilter && (
            <div style={{ marginBottom: 24, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['', ...PLATFORMS].map(p => (
                <button key={p} onClick={() => setPlatform(p)}
                  style={{
                    padding: '7px 16px', borderRadius: 8, fontSize: 13,
                    fontFamily: 'Fira Code, monospace', cursor: 'pointer',
                    transition: 'all 0.2s',
                    background: platform === p ? 'rgba(0,229,255,0.15)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${platform === p ? 'rgba(0,229,255,0.4)' : 'rgba(255,255,255,0.07)'}`,
                    color: platform === p ? '#00e5ff' : '#707070',
                  }}>
                  {p || 'Todas as lojas'}
                </button>
              ))}
            </div>
          )}

          {/* Category chips */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 36, flexWrap: 'wrap', overflowX: 'auto', paddingBottom: 4 }}>
            {FIXED_CATEGORIES.map(cat => {
              const active = category === cat.value
              return (
                <button key={cat.value} onClick={() => setCategory(cat.value)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '10px 20px', borderRadius: 100, fontSize: 14,
                    fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: active ? 600 : 400,
                    cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.25s',
                    background: active
                      ? 'linear-gradient(135deg, #ff2d9b, #a855f7)'
                      : 'rgba(255,255,255,0.04)',
                    border: active
                      ? '1px solid transparent'
                      : '1px solid rgba(255,255,255,0.08)',
                    color: active ? 'white' : '#707070',
                    boxShadow: active ? '0 0 20px rgba(255,45,155,0.3), 0 0 40px rgba(168,85,247,0.15)' : 'none',
                    transform: active ? 'scale(1.04)' : 'scale(1)',
                  }}>
                  <span style={{ fontSize: 16 }}>{cat.emoji}</span>
                  {cat.label}
                </button>
              )
            })}
          </div>

          {/* Active filters + count */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <span style={{ fontFamily: 'Fira Code, monospace', fontSize: 12, color: '#3a3a3a' }}>
              {loading ? '...' : `${filtered.length} produto${filtered.length !== 1 ? 's' : ''}`}
            </span>
            {hasFilters && (
              <button onClick={clearAll} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#ff2d9b', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Fira Code, monospace' }}>
                <X size={12} /> Limpar filtros
              </button>
            )}
          </div>

          {/* Product grid */}
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
              {[...Array(10)].map((_, i) => (
                <div key={i} className="card" style={{ opacity: 1 - i * 0.08 }}>
                  <div style={{ aspectRatio: '1/1', background: 'rgba(255,255,255,0.03)', animation: 'pulse 1.5s ease-in-out infinite' }} />
                  <div style={{ padding: 16 }}>
                    <div style={{ height: 12, background: 'rgba(255,255,255,0.04)', borderRadius: 6, marginBottom: 8, width: '50%' }} />
                    <div style={{ height: 14, background: 'rgba(255,255,255,0.04)', borderRadius: 6, marginBottom: 6 }} />
                    <div style={{ height: 12, background: 'rgba(255,255,255,0.04)', borderRadius: 6, width: '70%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '80px 0', color: '#3a3a3a' }}>
              <ShoppingBag size={48} style={{ margin: '0 auto 16px', opacity: 0.2 }} />
              <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: 18, color: '#505050', marginBottom: 8 }}>Nenhum produto encontrado</p>
              <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 14, color: '#3a3a3a' }}>Tente outros termos ou limpe os filtros</p>
              {hasFilters && (
                <button onClick={clearAll} className="btn-outline" style={{ marginTop: 24, cursor: 'pointer' }}>
                  <X size={14} /> Limpar filtros
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100% { opacity: 0.4; } 50% { opacity: 0.8; } }`}</style>
    </>
  )
}
