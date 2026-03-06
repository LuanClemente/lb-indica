import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, BookOpen, Users, TrendingUp, Plus, ArrowRight } from 'lucide-react'
import { supabase } from '../../lib/supabase'

function StatCard({ icon: Icon, label, value, color, loading }) {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-dark-400 text-sm font-body">{label}</p>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="font-display text-3xl font-bold text-white">
        {loading ? <span className="bg-dark-700 rounded w-16 h-8 block animate-pulse" /> : value}
      </p>
    </div>
  )
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, posts: 0, users: 0, comments: 0 })
  const [recentProducts, setRecentProducts] = useState([])
  const [recentPosts, setRecentPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      const [
        { count: products },
        { count: posts },
        { count: users },
        { count: comments },
        { data: prods },
        { data: blgs },
      ] = await Promise.all([
        supabase.from('products').select('*', { count: 'exact', head: true }),
        supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('comments').select('*', { count: 'exact', head: true }),
        supabase.from('products').select('id, name, published, created_at').order('created_at', { ascending: false }).limit(5),
        supabase.from('blog_posts').select('id, title, published, created_at').order('created_at', { ascending: false }).limit(5),
      ])
      setStats({ products: products || 0, posts: posts || 0, users: users || 0, comments: comments || 0 })
      setRecentProducts(prods || [])
      setRecentPosts(blgs || [])
      setLoading(false)
    }
    fetchStats()
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-dark-500 text-sm mt-1">Visão geral do site</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/admin/produtos/novo" className="btn-primary text-sm">
            <Plus size={15} /> Produto
          </Link>
          <Link to="/admin/blog/novo" className="btn-outline text-sm">
            <Plus size={15} /> Artigo
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={ShoppingBag} label="Produtos" value={stats.products} color="bg-brand-500/15 text-brand-400" loading={loading} />
        <StatCard icon={BookOpen} label="Artigos" value={stats.posts} color="bg-blue-500/15 text-blue-400" loading={loading} />
        <StatCard icon={Users} label="Usuários" value={stats.users} color="bg-purple-500/15 text-purple-400" loading={loading} />
        <StatCard icon={TrendingUp} label="Comentários" value={stats.comments} color="bg-green-500/15 text-green-400" loading={loading} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Products */}
        <div className="card">
          <div className="flex items-center justify-between p-5 border-b border-dark-800">
            <h2 className="font-display font-semibold text-white">Produtos recentes</h2>
            <Link to="/admin/produtos" className="text-brand-400 text-sm hover:text-brand-300 flex items-center gap-1">
              Ver todos <ArrowRight size={13} />
            </Link>
          </div>
          <div className="divide-y divide-dark-800">
            {loading ? [...Array(5)].map((_, i) => (
              <div key={i} className="p-4 flex items-center gap-3 animate-pulse">
                <div className="w-10 h-10 bg-dark-700 rounded-lg flex-shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 bg-dark-700 rounded w-3/4" />
                  <div className="h-3 bg-dark-700 rounded w-1/3" />
                </div>
              </div>
            )) : recentProducts.map(p => (
              <div key={p.id} className="flex items-center gap-3 p-4">
                <div className="w-10 h-10 bg-dark-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ShoppingBag size={16} className="text-dark-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-body truncate">{p.name}</p>
                </div>
                <span className={`text-xs font-mono px-2 py-0.5 rounded ${p.published ? 'bg-green-500/15 text-green-400' : 'bg-dark-700 text-dark-500'}`}>
                  {p.published ? 'Pub.' : 'Rascunho'}
                </span>
                <Link to={`/admin/produtos/${p.id}`} className="text-dark-500 hover:text-brand-400 transition-colors">
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="card">
          <div className="flex items-center justify-between p-5 border-b border-dark-800">
            <h2 className="font-display font-semibold text-white">Artigos recentes</h2>
            <Link to="/admin/blog" className="text-brand-400 text-sm hover:text-brand-300 flex items-center gap-1">
              Ver todos <ArrowRight size={13} />
            </Link>
          </div>
          <div className="divide-y divide-dark-800">
            {loading ? [...Array(5)].map((_, i) => (
              <div key={i} className="p-4 flex items-center gap-3 animate-pulse">
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 bg-dark-700 rounded w-3/4" />
                  <div className="h-3 bg-dark-700 rounded w-1/3" />
                </div>
              </div>
            )) : recentPosts.map(p => (
              <div key={p.id} className="flex items-center gap-3 p-4">
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-body truncate">{p.title}</p>
                </div>
                <span className={`text-xs font-mono px-2 py-0.5 rounded flex-shrink-0 ${p.published ? 'bg-green-500/15 text-green-400' : 'bg-dark-700 text-dark-500'}`}>
                  {p.published ? 'Pub.' : 'Rascunho'}
                </span>
                <Link to={`/admin/blog/${p.id}`} className="text-dark-500 hover:text-brand-400 transition-colors flex-shrink-0">
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
