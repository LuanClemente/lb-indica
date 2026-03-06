import { useState, useEffect } from 'react'
import { Users, Shield, ChevronDown } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import { formatDistanceToNow } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import toast from 'react-hot-toast'

const ROLES = [
  { value: 'user', label: 'Usuário', color: 'text-dark-300 bg-dark-700 border-dark-600' },
  { value: 'collaborator', label: 'Colaborador', color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
  { value: 'admin', label: 'Administrador', color: 'text-brand-400 bg-brand-500/10 border-brand-500/20' },
]

export default function AdminUsers() {
  const { user: currentUser } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('profiles').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { setUsers(data || []); setLoading(false) })
  }, [])

  async function changeRole(userId, newRole) {
    if (userId === currentUser.id) { toast.error('Não é possível alterar seu próprio papel'); return }
    await supabase.from('profiles').update({ role: newRole }).eq('id', userId)
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u))
    toast.success('Permissão atualizada!')
  }

  const getRoleStyle = (role) => ROLES.find(r => r.value === role)?.color || ROLES[0].color
  const getRoleLabel = (role) => ROLES.find(r => r.value === role)?.label || 'Usuário'

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Usuários</h1>
          <p className="text-dark-500 text-sm mt-1">{users.length} usuários registrados</p>
        </div>
      </div>

      <div className="card p-5 mb-6 border-brand-500/20 bg-brand-500/5">
        <div className="flex items-start gap-3">
          <Shield size={18} className="text-brand-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-white text-sm font-semibold mb-1">Papéis e permissões</p>
            <p className="text-dark-400 text-xs leading-relaxed">
              <strong className="text-dark-200">Usuário:</strong> Pode comentar e favoritar. &nbsp;
              <strong className="text-dark-200">Colaborador:</strong> Pode criar e editar conteúdo. &nbsp;
              <strong className="text-dark-200">Admin:</strong> Acesso total, incluindo gerenciar usuários.
            </p>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-800">
              <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider">Usuário</th>
              <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider hidden md:table-cell">Membro desde</th>
              <th className="text-left p-4 text-dark-400 text-xs font-mono uppercase tracking-wider">Papel</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-800">
            {loading ? [...Array(5)].map((_, i) => (
              <tr key={i} className="animate-pulse">
                <td className="p-4"><div className="flex items-center gap-3"><div className="w-9 h-9 bg-dark-700 rounded-full" /><div className="space-y-1.5"><div className="h-3.5 bg-dark-700 rounded w-28" /><div className="h-3 bg-dark-700 rounded w-36" /></div></div></td>
                <td className="p-4 hidden md:table-cell"><div className="h-3 bg-dark-700 rounded w-24" /></td>
                <td className="p-4"><div className="h-7 bg-dark-700 rounded w-28" /></td>
              </tr>
            )) : users.map(u => (
              <tr key={u.id} className="hover:bg-dark-800/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                      u.id === currentUser.id ? 'bg-brand-500/30 text-brand-400' : 'bg-dark-700 text-dark-300'
                    }`}>
                      {u.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className="text-white text-sm font-body">
                        {u.name || 'Sem nome'}
                        {u.id === currentUser.id && <span className="ml-2 text-xs text-brand-500 font-mono">(você)</span>}
                      </p>
                      <p className="text-dark-500 text-xs font-mono">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 hidden md:table-cell text-dark-500 text-xs font-mono">
                  {formatDistanceToNow(new Date(u.created_at), { addSuffix: true, locale: ptBR })}
                </td>
                <td className="p-4">
                  {u.id === currentUser.id ? (
                    <span className={`text-xs font-mono px-3 py-1.5 rounded-lg border font-bold ${getRoleStyle(u.role)}`}>
                      {getRoleLabel(u.role)}
                    </span>
                  ) : (
                    <select value={u.role || 'user'} onChange={e => changeRole(u.id, e.target.value)}
                      className="bg-dark-800 border border-dark-600 rounded-lg px-3 py-1.5 text-xs font-mono text-dark-200 outline-none hover:border-brand-500 transition-colors cursor-pointer">
                      {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                    </select>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!loading && users.length === 0 && (
          <div className="text-center py-16 text-dark-500">
            <Users size={36} className="mx-auto mb-3 opacity-20" />
            <p>Nenhum usuário ainda</p>
          </div>
        )}
      </div>
    </div>
  )
}
