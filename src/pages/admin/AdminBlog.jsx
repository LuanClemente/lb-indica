import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Eye, EyeOff, BookOpen } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import toast from 'react-hot-toast'

export default function AdminBlog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('blog_posts').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { setPosts(data || []); setLoading(false) })
  }, [])

  async function togglePublish(post) {
    await supabase.from('blog_posts').update({ published: !post.published }).eq('id', post.id)
    setPosts(prev => prev.map(p => p.id === post.id ? { ...p, published: !p.published } : p))
    toast.success(post.published ? 'Artigo despublicado' : 'Artigo publicado!')
  }

  async function deletePost(id) {
    if (!confirm('Deletar este artigo?')) return
    await supabase.from('blog_posts').delete().eq('id', id)
    setPosts(prev => prev.filter(p => p.id !== id))
    toast.success('Artigo deletado')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Blog</h1>
          <p className="text-dark-500 text-sm mt-1">{posts.length} artigos</p>
        </div>
        <Link to="/admin/blog/novo" className="btn-primary text-sm">
          <Plus size={15} /> Novo artigo
        </Link>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-800">
                <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider">Título</th>
                <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider hidden sm:table-cell">Categoria</th>
                <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider hidden md:table-cell">Data</th>
                <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider">Status</th>
                <th className="text-right p-4 text-dark-400 text-xs font-mono uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-800">
              {loading ? [...Array(6)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="p-4"><div className="h-4 bg-dark-700 rounded w-3/4" /></td>
                  <td className="p-4 hidden sm:table-cell"><div className="h-3 bg-dark-700 rounded w-20" /></td>
                  <td className="p-4 hidden md:table-cell"><div className="h-3 bg-dark-700 rounded w-24" /></td>
                  <td className="p-4"><div className="h-5 bg-dark-700 rounded w-16" /></td>
                  <td className="p-4"><div className="h-8 bg-dark-700 rounded w-20 ml-auto" /></td>
                </tr>
              )) : posts.map(post => (
                <tr key={post.id} className="hover:bg-dark-800/50 transition-colors">
                  <td className="p-4">
                    <p className="text-white text-sm font-body truncate max-w-[250px]">{post.title}</p>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    {post.category && <span className="tag text-xs">{post.category}</span>}
                  </td>
                  <td className="p-4 hidden md:table-cell text-dark-500 text-xs font-mono">
                    {formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: ptBR })}
                  </td>
                  <td className="p-4">
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-full ${post.published ? 'bg-green-500/15 text-green-400' : 'bg-dark-700 text-dark-400'}`}>
                      {post.published ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => togglePublish(post)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-700 transition-all"
                        title={post.published ? 'Despublicar' : 'Publicar'}>
                        {post.published ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <Link to={`/admin/blog/${post.id}`}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-dark-400 hover:text-brand-400 hover:bg-dark-700 transition-all">
                        <Pencil size={14} />
                      </Link>
                      <button onClick={() => deletePost(post.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-dark-400 hover:text-red-400 hover:bg-dark-700 transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && posts.length === 0 && (
            <div className="text-center py-16 text-dark-500">
              <BookOpen size={36} className="mx-auto mb-3 opacity-20" />
              <p>Nenhum artigo ainda</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
