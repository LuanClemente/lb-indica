import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { Save, ArrowLeft, Plus, Trash2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import toast from 'react-hot-toast'

const PLATFORMS = ['Mercado Livre', 'Shopee', 'AliExpress', 'Amazon', 'Outro']

function slugify(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export default function AdminProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id && id !== 'novo'

  const [form, setForm] = useState({
    name: '', slug: '', category: '', summary: '', description: '',
    image_url: '', estimated_price: '', youtube_url: '', related_post_slug: '',
    published: false, featured: false,
  })
  const [affiliateLinks, setAffiliateLinks] = useState([{ platform: 'Mercado Livre', url: '', price: '' }])
  const [loading, setLoading] = useState(false)
  const [slugEdited, setSlugEdited] = useState(false)

  useEffect(() => {
    if (isEdit) {
      supabase.from('products').select('*').eq('id', id).single().then(({ data }) => {
        if (data) {
          setForm({ ...data, estimated_price: data.estimated_price || '', youtube_url: data.youtube_url || '', related_post_slug: data.related_post_slug || '' })
          setAffiliateLinks(data.affiliate_links?.length ? data.affiliate_links : [{ platform: 'Mercado Livre', url: '', price: '' }])
          setSlugEdited(true)
        }
      })
    }
  }, [id, isEdit])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (name === 'name' && !slugEdited) {
      setForm(prev => ({ ...prev, name: value, slug: slugify(value) }))
    }
  }

  function updateLink(i, field, value) {
    setAffiliateLinks(prev => prev.map((l, idx) => idx === i ? { ...l, [field]: value } : l))
  }
  function addLink() { setAffiliateLinks(prev => [...prev, { platform: 'Shopee', url: '', price: '' }]) }
  function removeLink(i) { setAffiliateLinks(prev => prev.filter((_, idx) => idx !== i)) }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.slug) { toast.error('Nome e slug são obrigatórios'); return }
    setLoading(true)
    try {
      const payload = {
        ...form,
        estimated_price: form.estimated_price ? parseFloat(form.estimated_price) : null,
        affiliate_links: affiliateLinks.filter(l => l.url),
      }
      if (isEdit) {
        const { error } = await supabase.from('products').update(payload).eq('id', id)
        if (error) throw error
        toast.success('Produto atualizado!')
      } else {
        const { error } = await supabase.from('products').insert(payload)
        if (error) throw error
        toast.success('Produto criado!')
      }
      navigate('/admin/produtos')
    } catch (err) {
      toast.error(err.message || 'Erro ao salvar')
    } finally { setLoading(false) }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin/produtos" className="text-dark-400 hover:text-white transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="font-display text-3xl font-bold text-white">{isEdit ? 'Editar produto' : 'Novo produto'}</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Main */}
          <div className="lg:col-span-2 space-y-5">
            <div className="card p-6 space-y-4">
              <h2 className="font-display font-semibold text-white border-b border-dark-800 pb-3">Informações básicas</h2>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Nome *</label>
                <input name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Nome do produto" required />
              </div>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Slug (URL) *</label>
                <input name="slug" value={form.slug} onChange={e => { setSlugEdited(true); handleChange(e) }} className="input-field font-mono text-sm" placeholder="nome-do-produto" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-dark-400 text-sm mb-1.5 block">Categoria</label>
                  <input name="category" value={form.category} onChange={handleChange} className="input-field" placeholder="ex: Eletrônicos" />
                </div>
                <div>
                  <label className="text-dark-400 text-sm mb-1.5 block">Preço estimado (R$)</label>
                  <input name="estimated_price" type="number" step="0.01" value={form.estimated_price} onChange={handleChange} className="input-field" placeholder="0.00" />
                </div>
              </div>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Resumo</label>
                <textarea name="summary" value={form.summary} onChange={handleChange} rows={3} className="input-field resize-none" placeholder="Breve descrição do produto..." />
              </div>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Descrição completa (HTML)</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={8} className="input-field resize-none font-mono text-sm" placeholder="<p>Descrição detalhada...</p>" />
              </div>
            </div>

            {/* Affiliate Links */}
            <div className="card p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-dark-800 pb-3">
                <h2 className="font-display font-semibold text-white">Links de afiliado</h2>
                <button type="button" onClick={addLink} className="btn-ghost text-sm text-brand-400">
                  <Plus size={14} /> Adicionar
                </button>
              </div>
              {affiliateLinks.map((link, i) => (
                <div key={i} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <div>
                    <label className="text-dark-500 text-xs mb-1 block font-mono">Plataforma</label>
                    <select value={link.platform} onChange={e => updateLink(i, 'platform', e.target.value)} className="input-field text-sm">
                      {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-dark-500 text-xs mb-1 block font-mono">URL do produto</label>
                    <input value={link.url} onChange={e => updateLink(i, 'url', e.target.value)} className="input-field text-sm" placeholder="https://..." />
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="text-dark-500 text-xs mb-1 block font-mono">Preço (opcional)</label>
                      <input type="number" step="0.01" value={link.price} onChange={e => updateLink(i, 'price', e.target.value)} className="input-field text-sm" placeholder="0.00" />
                    </div>
                    {affiliateLinks.length > 1 && (
                      <button type="button" onClick={() => removeLink(i)} className="mt-5 text-red-400 hover:text-red-300 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="card p-6 space-y-4">
              <h2 className="font-display font-semibold text-white border-b border-dark-800 pb-3">Publicação</h2>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" name="published" checked={form.published} onChange={handleChange}
                  className="w-4 h-4 accent-brand-500" />
                <span className="text-dark-300 text-sm">Publicado</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange}
                  className="w-4 h-4 accent-brand-500" />
                <span className="text-dark-300 text-sm">Destaque</span>
              </label>
            </div>

            <div className="card p-6 space-y-4">
              <h2 className="font-display font-semibold text-white border-b border-dark-800 pb-3">Mídia</h2>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">URL da imagem</label>
                <input name="image_url" value={form.image_url} onChange={handleChange} className="input-field text-sm" placeholder="https://..." />
              </div>
              {form.image_url && (
                <img src={form.image_url} alt="preview" className="w-full aspect-square object-cover rounded-lg bg-dark-700" />
              )}
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">URL do YouTube</label>
                <input name="youtube_url" value={form.youtube_url} onChange={handleChange} className="input-field text-sm" placeholder="https://youtube.com/watch?v=..." />
              </div>
            </div>

            <div className="card p-6 space-y-4">
              <h2 className="font-display font-semibold text-white border-b border-dark-800 pb-3">Relacionamentos</h2>
              <div>
                <label className="text-dark-400 text-sm mb-1.5 block">Slug do artigo do blog</label>
                <input name="related_post_slug" value={form.related_post_slug} onChange={handleChange} className="input-field text-sm font-mono" placeholder="meu-artigo" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
              {loading ? <div className="w-5 h-5 border-2 border-dark-950/30 border-t-dark-950 rounded-full animate-spin" />
                : <><Save size={16} /> {isEdit ? 'Salvar alterações' : 'Criar produto'}</>}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
