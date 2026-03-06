import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Eye, EyeOff, ShoppingBag } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import toast from 'react-hot-toast'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    setProducts(data || [])
    setLoading(false)
  }

  async function togglePublish(product) {
    await supabase.from('products').update({ published: !product.published }).eq('id', product.id)
    setProducts(prev => prev.map(p => p.id === product.id ? { ...p, published: !p.published } : p))
    toast.success(product.published ? 'Produto despublicado' : 'Produto publicado!')
  }

  async function deleteProduct(id) {
    if (!confirm('Tem certeza que quer deletar este produto?')) return
    await supabase.from('products').delete().eq('id', id)
    setProducts(prev => prev.filter(p => p.id !== id))
    toast.success('Produto deletado')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Produtos</h1>
          <p className="text-dark-500 text-sm mt-1">{products.length} produtos cadastrados</p>
        </div>
        <Link to="/admin/produtos/novo" className="btn-primary text-sm">
          <Plus size={15} /> Novo produto
        </Link>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-800">
                <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider">Produto</th>
                <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider hidden sm:table-cell">Categoria</th>
                <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider hidden md:table-cell">Preço</th>
                <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider">Status</th>
                <th className="text-right p-4 text-dark-400 text-xs font-mono uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-800">
              {loading ? [...Array(8)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="p-4"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-dark-700 rounded-lg" /><div className="h-4 bg-dark-700 rounded w-32" /></div></td>
                  <td className="p-4 hidden sm:table-cell"><div className="h-3 bg-dark-700 rounded w-20" /></td>
                  <td className="p-4 hidden md:table-cell"><div className="h-3 bg-dark-700 rounded w-16" /></td>
                  <td className="p-4"><div className="h-5 bg-dark-700 rounded w-16" /></td>
                  <td className="p-4"><div className="h-8 bg-dark-700 rounded w-20 ml-auto" /></td>
                </tr>
              )) : products.map(product => (
                <tr key={product.id} className="hover:bg-dark-800/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-dark-700 rounded-lg overflow-hidden flex-shrink-0">
                        {product.image_url
                          ? <img src={product.image_url} alt="" className="w-full h-full object-cover" />
                          : <div className="w-full h-full flex items-center justify-center"><ShoppingBag size={14} className="text-dark-600" /></div>
                        }
                      </div>
                      <span className="font-body text-white text-sm truncate max-w-[200px]">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    {product.category && <span className="tag text-xs">{product.category}</span>}
                  </td>
                  <td className="p-4 hidden md:table-cell text-brand-400 font-mono text-sm">
                    {product.estimated_price ? `R$ ${Number(product.estimated_price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '—'}
                  </td>
                  <td className="p-4">
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-full ${product.published ? 'bg-green-500/15 text-green-400' : 'bg-dark-700 text-dark-400'}`}>
                      {product.published ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => togglePublish(product)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-700 transition-all"
                        title={product.published ? 'Despublicar' : 'Publicar'}>
                        {product.published ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <Link to={`/admin/produtos/${product.id}`}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-dark-400 hover:text-brand-400 hover:bg-dark-700 transition-all">
                        <Pencil size={14} />
                      </Link>
                      <button onClick={() => deleteProduct(product.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-dark-400 hover:text-red-400 hover:bg-dark-700 transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && products.length === 0 && (
            <div className="text-center py-16 text-dark-500">
              <ShoppingBag size={36} className="mx-auto mb-3 opacity-20" />
              <p>Nenhum produto ainda</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
