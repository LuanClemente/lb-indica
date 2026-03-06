import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { User, Mail, Shield, Save } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user, profile, isAdmin, isCollaborator } = useAuth()
  const [name, setName] = useState(profile?.name || '')
  const [loading, setLoading] = useState(false)

  async function handleSave(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await supabase.from('profiles').update({ name }).eq('id', user.id)
      toast.success('Perfil atualizado!')
    } catch { toast.error('Erro ao salvar') }
    finally { setLoading(false) }
  }

  const roleLabel = isAdmin ? 'Administrador' : isCollaborator ? 'Colaborador' : 'Usuário'
  const roleColor = isAdmin ? 'text-brand-400 bg-brand-500/10 border-brand-500/20' : isCollaborator ? 'text-purple-400 bg-purple-500/10 border-purple-500/20' : 'text-dark-300 bg-dark-700 border-dark-600'

  return (
    <>
      <Helmet><title>Meu Perfil — LB Indica</title></Helmet>
      <div className="pt-24 pb-16 min-h-screen">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <h1 className="font-display text-4xl font-bold text-white flex items-center gap-3">
              <User className="text-brand-500" size={32} /> Meu Perfil
            </h1>
          </div>

          <div className="card p-8 space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-brand-500/20 rounded-2xl flex items-center justify-center text-brand-400 font-display font-bold text-2xl">
                {profile?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div>
                <p className="font-display font-bold text-white text-lg">{profile?.name}</p>
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${roleColor}`}>
                  <Shield size={10} className="inline mr-1" />{roleLabel}
                </span>
              </div>
            </div>

            <div className="border-t border-dark-800" />

            {/* Email (readonly) */}
            <div>
              <label className="text-dark-400 text-sm mb-2 flex items-center gap-1.5"><Mail size={13} /> Email</label>
              <input type="email" value={user?.email || ''} disabled
                className="input-field opacity-50 cursor-not-allowed" />
            </div>

            {/* Name */}
            <form onSubmit={handleSave}>
              <label className="text-dark-400 text-sm mb-2 flex items-center gap-1.5"><User size={13} /> Nome</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                className="input-field mb-4" required />
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
                {loading ? <div className="w-5 h-5 border-2 border-dark-950/30 border-t-dark-950 rounded-full animate-spin" />
                  : <><Save size={15} /> Salvar alterações</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
