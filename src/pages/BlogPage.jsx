import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Search, BookOpen, Calendar, User } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'

function PostCard({ post, featured = false }) {
  if (featured) {
    return (
      <Link to={`/blog/${post.slug}`} className="card-hover group block lg:col-span-2">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-video md:aspect-auto overflow-hidden bg-dark-700">
            {post.cover_url ? (
              <img src={post.cover_url} alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-dark-600 bg-dark-800 min-h-48">
                <BookOpen size={48} />
              </div>
            )}
          </div>
          <div className="p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              {post.category && <span className="tag">{post.category}</span>}
              <span className="bg-brand-500/10 text-brand-400 text-xs font-mono font-bold px-2 py-0.5 rounded border border-brand-500/30">DESTAQUE</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white leading-snug mb-4 group-hover:text-brand-400 transition-colors">
              {post.title}
            </h2>
            <p className="text-dark-400 leading-relaxed mb-6 line-clamp-3">{post.excerpt}</p>
            <div className="flex items-center gap-4 text-dark-500 text-xs font-mono">
              <span className="flex items-center gap-1"><Calendar size={12} />
                {formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: ptBR })}
              </span>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link to={`/blog/${post.slug}`} className="card-hover group block">
      <div className="aspect-video overflow-hidden bg-dark-700">
        {post.cover_url ? (
          <img src={post.cover_url} alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-dark-600">
            <BookOpen size={32} />
          </div>
        )}
      </div>
      <div className="p-5">
        {post.category && <span className="tag text-xs mb-3 inline-block">{post.category}</span>}
        <h2 className="font-display font-bold text-white leading-snug mb-2 group-hover:text-brand-400 transition-colors line-clamp-2">
          {post.title}
        </h2>
        <p className="text-dark-500 text-sm leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
        <div className="text-dark-600 text-xs font-mono flex items-center gap-1">
          <Calendar size={11} />
          {formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: ptBR })}
        </div>
      </div>
    </Link>
  )
}

export default function BlogPage() {
  const [posts, setPosts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    async function fetchPosts() {
      const { data } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
      setPosts(data || [])
      setFiltered(data || [])
      const cats = [...new Set((data || []).map(p => p.category).filter(Boolean))]
      setCategories(cats)
      setLoading(false)
    }
    fetchPosts()
  }, [])

  useEffect(() => {
    let result = posts
    if (search) result = result.filter(p =>
      p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt?.toLowerCase().includes(search.toLowerCase())
    )
    if (category) result = result.filter(p => p.category === category)
    setFiltered(result)
  }, [search, category, posts])

  const featured = filtered[0]
  const rest = filtered.slice(1)

  return (
    <>
      <Helmet>
        <title>Blog — LB Indica</title>
        <meta name="description" content="Resenhas, dicas e experiências com os melhores produtos." />
      </Helmet>

      <div className="pt-24 pb-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-12">
            <p className="text-brand-500 font-mono text-sm uppercase tracking-widest mb-2">Blog</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">Artigos & Resenhas</h1>
            <p className="text-dark-400">Experiências reais com produtos indicados.</p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-500" />
              <input type="text" placeholder="Buscar artigos..."
                value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button onClick={() => setCategory('')}
                className={`px-4 py-2.5 rounded-lg text-sm transition-all font-body ${!category ? 'bg-brand-500 text-dark-950 font-semibold' : 'bg-dark-800 text-dark-300 hover:text-white border border-dark-700'}`}>
                Todos
              </button>
              {categories.map(cat => (
                <button key={cat} onClick={() => setCategory(cat === category ? '' : cat)}
                  className={`px-4 py-2.5 rounded-lg text-sm transition-all font-body ${category === cat ? 'bg-brand-500 text-dark-950 font-semibold' : 'bg-dark-800 text-dark-300 hover:text-white border border-dark-700'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="aspect-video bg-dark-700" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 bg-dark-700 rounded w-1/3" />
                    <div className="h-5 bg-dark-700 rounded" />
                    <div className="h-4 bg-dark-700 rounded w-4/5" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <div className="space-y-6">
              {featured && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <PostCard post={featured} featured />
                </div>
              )}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map(p => <PostCard key={p.id} post={p} />)}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-24 text-dark-500">
              <BookOpen size={48} className="mx-auto mb-4 opacity-20" />
              <p className="font-display text-lg">Nenhum artigo encontrado</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
