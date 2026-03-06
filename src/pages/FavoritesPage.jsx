import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function FavoritesPage() {
  const { user } = useAuth()
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFavorites() {
      const { data } = await supabase
        .from('favorites')
        .select('*, products(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
      setFavorites(data || [])
      setLoading(false)
    }
    fetchFavorites()
  }, [user])

  async function removeFavorite(favId) {
    await supabase.from('favorites').delete().eq('id', favId)
    setFavorites(prev => prev.filter(f => f.id !== favId))
    toast.success('Removido dos favoritos')
  }

  return (
    <>
      <Helmet><title>Favoritos — LB Indica</title></Helmet>
      <div className="pt-24 pb-16 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h1 className="font-display text-4xl font-bold text-white flex items-center gap-3">
              <Heart className="text-brand-500" size={32} /> Meus Favoritos
            </h1>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="aspect-square bg-dark-700" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-dark-700 rounded" />
                    <div className="h-3 bg-dark-700 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : favorites.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {favorites.map(fav => (
                <div key={fav.id} className="card-hover group relative">
                  <button onClick={() => removeFavorite(fav.id)}
                    className="absolute top-2 right-2 z-10 w-8 h-8 bg-dark-900/80 rounded-lg flex items-center justify-center text-dark-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                    <Trash2 size={14} />
                  </button>
                  <Link to={`/produtos/${fav.products?.slug}`}>
                    <div className="aspect-square overflow-hidden bg-dark-700">
                      {fav.products?.image_url ? (
                        <img src={fav.products.image_url} alt={fav.products.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-dark-600">
                          <ShoppingBag size={32} />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-semibold text-white text-sm line-clamp-2 group-hover:text-brand-400 transition-colors">
                        {fav.products?.name}
                      </h3>
                      {fav.products?.estimated_price && (
                        <p className="text-brand-400 font-mono text-sm mt-1">
                          R$ {Number(fav.products.estimated_price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                      )}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 text-dark-500">
              <Heart size={48} className="mx-auto mb-4 opacity-20" />
              <p className="font-display text-lg text-dark-400">Nenhum favorito ainda</p>
              <p className="text-sm mt-2 mb-8">Explore os produtos e salve os que mais gostar!</p>
              <Link to="/produtos" className="btn-primary">Ver produtos</Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
