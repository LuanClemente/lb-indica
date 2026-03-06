import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <>
      <Helmet><title>Página não encontrada — LB Indica</title></Helmet>
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
        </div>
        <div className="relative">
          <p className="font-display text-[120px] font-extrabold text-brand-500/20 leading-none select-none">404</p>
          <h1 className="font-display text-3xl font-bold text-white -mt-4 mb-4">Página não encontrada</h1>
          <p className="text-dark-400 mb-8">A página que você está procurando não existe ou foi movida.</p>
          <div className="flex items-center justify-center gap-4">
            <button onClick={() => window.history.back()} className="btn-outline text-sm">
              <ArrowLeft size={15} /> Voltar
            </button>
            <Link to="/" className="btn-primary text-sm">
              <Home size={15} /> Ir para Home
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
