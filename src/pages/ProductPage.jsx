import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Heart, ExternalLink, Youtube, Star, ShoppingBag, ChevronLeft, Share2 } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const PLATFORM_COLORS = {
  'Mercado Livre': 'bg-yellow-500 hover:bg-yellow-400 text-dark-950',
  'Shopee': 'bg-orange-500 hover:bg-orange-400 text-white',
  'AliExpress': 'bg-red-600 hover:bg-red-500 text-white',
  'Amazon': 'bg-amber-500 hover:bg-amber-400 text-dark-950',
}

function YoutubeEmbed({ videoId }) {
  if (!videoId) return null
  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden bg-dark-800">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />
    </div>
  )
}

function extractYoutubeId(url) {
  if (!url) return null
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([\w-]{11})/)
  return match ? match[1] : null
}

export default function ProductPage() {
  const { slug } = useParams()
  const { user } = useAuth()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isFav, setIsFav] = useState(false)
  const [favLoading, setFavLoading] = useState(false)

  useEffect(() => {
    async function fetchProduct() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .single()
      setProduct(data)
      setLoading(false)

      if (data) {
        await supabase.rpc('increment_product_views', { product_id: data.id }).catch(() => {})
      }
    }
    fetchProduct()
  }, [slug])

  useEffect(() => {
    if (!user || !product) return
    supabase.from('favorites').select('id').eq('user_id', user.id).eq('product_id', product.id).single()
      .then(({ data }) => setIsFav(!!data))
  }, [user, product])

  async function toggleFavorite() {
    if (!user) { toast.error('Entre na sua conta para salvar favoritos!'); return }
    setFavLoading(true)
    try {
      if (isFav) {
        await supabase.from('favorites').delete().eq('user_id', user.id).eq('product_id', product.id)
        setIsFav(false)
        toast.success('Removido dos favoritos')
      } else {
        await supabase.from('favorites').insert({ user_id: user.id, product_id: product.id })
        setIsFav(true)
        toast.success('Adicionado aos favoritos!')
      }
    } catch { toast.error('Erro ao atualizar favoritos') }
    finally { setFavLoading(false) }
  }

  async function handleShare() {
    try {
      await navigator.share({ title: product.name, url: window.location.href })
    } catch {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copiado!')
    }
  }

  if (loading) return (
    <div className="min-h-screen pt-24 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!product) return (
    <div className="min-h-screen pt-24 flex flex-col items-center justify-center text-center px-4">
      <ShoppingBag size={48} className="text-dark-600 mb-4" />
      <h1 className="font-display text-2xl font-bold text-white mb-2">Produto não encontrado</h1>
      <Link to="/produtos" className="btn-outline mt-6">Ver todos os produtos</Link>
    </div>
  )

  const affiliateLinks = product.affiliate_links || []
  const videoId = extractYoutubeId(product.youtube_url)

  return (
    <>
      <Helmet>
        <title>{product.name} — LB Indica</title>
        <meta name="description" content={product.summary} />
        {product.image_url && <meta property="og:image" content={product.image_url} />}
      </Helmet>

      <div className="pt-24 pb-16 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-dark-500 text-sm font-mono mb-8">
            <Link to="/produtos" className="hover:text-brand-400 transition-colors flex items-center gap-1">
              <ChevronLeft size={14} /> Produtos
            </Link>
            <span>/</span>
            {product.category && <><span className="hover:text-brand-400 cursor-pointer">{product.category}</span><span>/</span></>}
            <span className="text-dark-300 truncate">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Image */}
            <div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-dark-800 border border-dark-700">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-dark-600">
                    <ShoppingBag size={64} />
                  </div>
                )}
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  {product.category && <span className="tag mb-3 inline-block">{product.category}</span>}
                  <h1 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">{product.name}</h1>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={handleShare} className="w-10 h-10 bg-dark-800 border border-dark-700 rounded-lg flex items-center justify-center text-dark-400 hover:text-white transition-colors">
                    <Share2 size={16} />
                  </button>
                  <button onClick={toggleFavorite} disabled={favLoading}
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-all ${
                      isFav ? 'bg-brand-500/20 border-brand-500/50 text-brand-400' : 'bg-dark-800 border-dark-700 text-dark-400 hover:text-brand-400'
                    }`}>
                    <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

              {product.estimated_price && (
                <div className="my-6">
                  <p className="text-dark-500 text-xs font-mono uppercase tracking-wider mb-1">Preço estimado</p>
                  <div className="font-display text-3xl font-bold text-brand-400">
                    R$ {Number(product.estimated_price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </div>
                </div>
              )}

              {product.summary && (
                <p className="text-dark-300 leading-relaxed mb-8 font-body">{product.summary}</p>
              )}

              {/* Affiliate Links */}
              {affiliateLinks.length > 0 && (
                <div className="space-y-3">
                  <p className="text-dark-400 text-xs font-mono uppercase tracking-wider">Comprar em:</p>
                  {affiliateLinks.map((link) => (
                    <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer sponsored"
                      className={`flex items-center justify-between w-full px-5 py-3.5 rounded-xl font-semibold font-display text-sm transition-all duration-200 ${
                        PLATFORM_COLORS[link.platform] || 'bg-dark-700 hover:bg-dark-600 text-white'
                      }`}>
                      <span>{link.platform}</span>
                      <div className="flex items-center gap-2">
                        {link.price && <span className="font-mono text-xs opacity-80">R$ {Number(link.price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>}
                        <ExternalLink size={14} />
                      </div>
                    </a>
                  ))}
                </div>
              )}

              <p className="text-dark-600 text-xs mt-4 font-mono">
                * Links de afiliado. Os preços podem variar.
              </p>
            </div>
          </div>

          {/* Full description */}
          {product.description && (
            <div className="mt-16">
              <div className="border-t border-dark-800 pt-12">
                <h2 className="font-display text-2xl font-bold text-white mb-6">Sobre o produto</h2>
                <div className="prose prose-invert max-w-none text-dark-300 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: product.description }} />
              </div>
            </div>
          )}

          {/* YouTube video */}
          {videoId && (
            <div className="mt-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                  <Youtube size={16} className="text-white" />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">Vídeo do produto</h2>
              </div>
              <YoutubeEmbed videoId={videoId} />
            </div>
          )}

          {/* Related blog posts */}
          {product.related_post_slug && (
            <div className="mt-12 card p-6 border-brand-500/20 bg-brand-500/5">
              <p className="text-brand-400 text-sm font-mono mb-2">Leia também no blog</p>
              <Link to={`/blog/${product.related_post_slug}`}
                className="font-display font-semibold text-white hover:text-brand-400 transition-colors flex items-center gap-2">
                Ver resenha completa <ExternalLink size={14} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
