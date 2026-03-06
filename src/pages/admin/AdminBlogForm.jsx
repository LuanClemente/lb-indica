import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { Save, ArrowLeft } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

function slugify(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export default function AdminBlogForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const isEdit = !!id && id !== 'novo'

  const [form, setForm] = useState({
    title: '', slug: '', category: '', excerpt: '', content: '',
    cover_url: '', youtube_url: '', related_product_slug: '', published: false,
  })
  const [loading, setLoading] = useState(false)
  const [slugEdited, setSlugEdited] = useState(false)

  useEffect(() => {
    if (isEdit) {
      supabase.from('blog_posts').select('*').eq('id', id).single().then(({ data }) => {
        if (data) { setForm({ ...data, youtube_url: data.youtube_url || '', related_product_slug: data.related_product_slug || '' }); setSlugEdited(true) }
      })
    }
  }, [id, isEdit])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (name === 'title' && !slugEdited) {
      setForm(prev => ({ ...prev, title: value, slug: slugify(value) }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.title || !form.slug) { toast.error('Título e slug obrigatórios'); return }
    setLoading(true)
    try {
      const payload = { ...form, author_id: user.id }
      if (isEdit) {
        const { error } = await supabase.from('blog_posts').update(payload).eq('id', id)
        if (error) throw error
        toast.success('Artigo atualizado!')
      } else {
        const { error } = await supabase.from('blog_posts').insert(payload)
        if (error) throw error
        toast.success('Artigo criado!')
      }
      navigate('/admin/blog')
    } catch (err) { toast.error(err.message || 'Erro ao salvar') }
    finally { setLoading(false) }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin/blog" className="text-dark-400 hover:text-white transition-colors"><ArrowLeft size={20} /></Link>
        <h1 className="font-display text-3xl font-bold text-white">{isEdit ? 'Editar artigo' : 'Novo artigo'}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <div className="card p-6 space-y-4">
              <h2 className="font-display font-semibold text-white border-b border-dark-800 pb-3">Conteúdo</h2>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Título *</label>
                <input name="title" value={form.title} onChange={handleChange} className="input-field" placeholder="Título do artigo" required />
              </div>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Slug (URL) *</label>
                <input name="slug" value={form.slug} onChange={e => { setSlugEdited(true); handleChange(e) }} className="input-field font-mono text-sm" placeholder="titulo-do-artigo" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-dark-400 text-sm mb-1.5 block">Categoria</label>
                  <input name="category" value={form.category} onChange={handleChange} className="input-field" placeholder="ex: Review" />
                </div>
              </div>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Resumo / Excerpt</label>
                <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={3} className="input-field resize-none" placeholder="Um parágrafo descrevendo o artigo..." />
              </div>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Conteúdo (HTML)</label>
                <textarea name="content" value={form.content} onChange={handleChange} rows={16} className="input-field resize-none font-mono text-sm" placeholder="<h2>Introdução</h2><p>Conteúdo do artigo...</p>" />
                <p className="text-dark-600 text-xs mt-1.5 font-mono">Use HTML para formatar. Tags suportadas: h2, h3, p, strong, em, ul, ol, li, a, blockquote</p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="card p-6 space-y-4">
              <h2 className="font-display font-semibold text-white border-b border-dark-800 pb-3">Publicação</h2>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" name="published" checked={form.published} onChange={handleChange} className="w-4 h-4 accent-brand-500" />
                <span className="text-dark-300 text-sm">Publicado</span>
              </label>
            </div>

            <div className="card p-6 space-y-4">
              <h2 className="font-display font-semibold text-white border-b border-dark-800 pb-3">Mídia</h2>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">URL da capa</label>
                <input name="cover_url" value={form.cover_url} onChange={handleChange} className="input-field text-sm" placeholder="https://..." />
              </div>
              {form.cover_url && (
                <img src={form.cover_url} alt="preview" className="w-full aspect-video object-cover rounded-lg bg-dark-700" />
              )}
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">URL do YouTube</label>
                <input name="youtube_url" value={form.youtube_url} onChange={handleChange} className="input-field text-sm" placeholder="https://youtube.com/watch?v=..." />
              </div>
            </div>

            <div className="card p-6 space-y-4">
              <h2 className="font-display font-semibold text-white border-b border-dark-800 pb-3">Relacionamentos</h2>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Slug do produto relacionado</label>
                <input name="related_product_slug" value={form.related_product_slug} onChange={handleChange} className="input-field text-sm font-mono" placeholder="meu-produto" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
              {loading ? <div className="w-5 h-5 border-2 border-dark-950/30 border-t-dark-950 rounded-full animate-spin" />
                : <><Save size={16} /> {isEdit ? 'Salvar alterações' : 'Criar artigo'}</>}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
