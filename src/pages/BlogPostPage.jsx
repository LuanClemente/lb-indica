import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Calendar, ChevronLeft, MessageCircle, Heart, Send, ExternalLink, Youtube } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { formatDistanceToNow, format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import toast from 'react-hot-toast'

function extractYoutubeId(url) {
  if (!url) return null
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([\w-]{11})/)
  return match ? match[1] : null
}

function Comment({ comment }) {
  return (
    <div className="flex gap-4">
      <div className="w-9 h-9 bg-brand-500/20 rounded-full flex items-center justify-center text-brand-400 font-bold text-sm flex-shrink-0">
        {comment.profiles?.name?.[0]?.toUpperCase() || 'A'}
      </div>
      <div className="flex-1">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-display font-semibold text-white text-sm">{comment.profiles?.name || 'Anônimo'}</span>
          <span className="text-dark-600 text-xs font-mono">
            {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true, locale: ptBR })}
          </span>
        </div>
        <p className="text-dark-300 text-sm leading-relaxed">{comment.content}</p>
      </div>
    </div>
  )
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const { user } = useAuth()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    async function fetchPost() {
      const { data } = await supabase
        .from('blog_posts')
        .select('*, profiles(name)')
        .eq('slug', slug)
        .eq('published', true)
        .single()
      setPost(data)
      setLoading(false)
    }
    fetchPost()
  }, [slug])

  useEffect(() => {
    if (!post) return
    async function fetchComments() {
      const { data } = await supabase
        .from('comments')
        .select('*, profiles(name)')
        .eq('post_id', post.id)
        .order('created_at', { ascending: true })
      setComments(data || [])
    }
    fetchComments()
  }, [post])

  async function submitComment(e) {
    e.preventDefault()
    if (!user) { toast.error('Entre na sua conta para comentar!'); return }
    if (!newComment.trim()) return
    setSubmitting(true)
    try {
      const { data, error } = await supabase.from('comments').insert({
        post_id: post.id, user_id: user.id, content: newComment.trim(),
      }).select('*, profiles(name)').single()
      if (error) throw error
      setComments(prev => [...prev, data])
      setNewComment('')
      toast.success('Comentário enviado!')
    } catch { toast.error('Erro ao enviar comentário') }
    finally { setSubmitting(false) }
  }

  if (loading) return (
    <div className="min-h-screen pt-24 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!post) return (
    <div className="min-h-screen pt-24 flex flex-col items-center justify-center text-center px-4">
      <h1 className="font-display text-2xl font-bold text-white mb-2">Artigo não encontrado</h1>
      <Link to="/blog" className="btn-outline mt-6">Ver todos os artigos</Link>
    </div>
  )

  const videoId = extractYoutubeId(post.youtube_url)

  return (
    <>
      <Helmet>
        <title>{post.title} — LB Indica</title>
        <meta name="description" content={post.excerpt} />
        {post.cover_url && <meta property="og:image" content={post.cover_url} />}
      </Helmet>

      <div className="pt-24 pb-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-dark-500 text-sm font-mono mb-8">
            <Link to="/blog" className="hover:text-brand-400 transition-colors flex items-center gap-1">
              <ChevronLeft size={14} /> Blog
            </Link>
            {post.category && <><span>/</span><span>{post.category}</span></>}
          </div>

          {/* Header */}
          <header className="mb-10">
            {post.category && <span className="tag mb-4 inline-block">{post.category}</span>}
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-dark-300 text-lg leading-relaxed mb-6">{post.excerpt}</p>
            )}
            <div className="flex items-center gap-4 text-dark-500 text-sm font-mono pb-8 border-b border-dark-800">
              <span className="flex items-center gap-1.5">
                <Calendar size={13} />
                {format(new Date(post.created_at), "d 'de' MMMM 'de' yyyy", { locale: ptBR })}
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle size={13} />
                {comments.length} comentário{comments.length !== 1 ? 's' : ''}
              </span>
            </div>
          </header>

          {/* Cover image */}
          {post.cover_url && (
            <div className="aspect-video rounded-2xl overflow-hidden mb-10 bg-dark-800">
              <img src={post.cover_url} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* Content */}
          <article className="prose prose-invert prose-orange max-w-none mb-12
            prose-headings:font-display prose-headings:text-white
            prose-p:text-dark-300 prose-p:leading-relaxed
            prose-a:text-brand-400 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-white prose-code:text-brand-400 prose-code:bg-dark-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
            prose-blockquote:border-brand-500 prose-blockquote:text-dark-400"
            dangerouslySetInnerHTML={{ __html: post.content }} />

          {/* YouTube embed */}
          {videoId && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                  <Youtube size={16} className="text-white" />
                </div>
                <h2 className="font-display text-xl font-bold text-white">Vídeo relacionado</h2>
              </div>
              <div className="aspect-video rounded-xl overflow-hidden">
                <iframe src={`https://www.youtube.com/embed/${videoId}`} title="YouTube"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen className="w-full h-full" />
              </div>
            </div>
          )}

          {/* Related product */}
          {post.related_product_slug && (
            <div className="card p-6 border-brand-500/20 bg-brand-500/5 mb-12">
              <p className="text-brand-400 text-sm font-mono mb-2">Produto indicado neste artigo</p>
              <Link to={`/produtos/${post.related_product_slug}`}
                className="font-display font-semibold text-white hover:text-brand-400 transition-colors flex items-center gap-2 text-lg">
                Ver produto completo <ExternalLink size={16} />
              </Link>
            </div>
          )}

          {/* Comments */}
          <section>
            <h2 className="font-display text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <MessageCircle size={22} className="text-brand-500" />
              Comentários ({comments.length})
            </h2>

            {/* Comment form */}
            <form onSubmit={submitComment} className="card p-5 mb-8">
              {!user && (
                <p className="text-dark-400 text-sm mb-4 font-body">
                  <Link to="/login" className="text-brand-400 hover:underline">Entre na sua conta</Link> para comentar.
                </p>
              )}
              <textarea
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                placeholder={user ? "Deixe seu comentário..." : "Entre para comentar"}
                disabled={!user}
                rows={3}
                className="input-field resize-none mb-3 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              {user && (
                <div className="flex justify-end">
                  <button type="submit" disabled={submitting || !newComment.trim()} className="btn-primary text-sm">
                    <Send size={14} /> {submitting ? 'Enviando...' : 'Comentar'}
                  </button>
                </div>
              )}
            </form>

            {/* Comments list */}
            {comments.length > 0 ? (
              <div className="space-y-6">
                {comments.map(c => <Comment key={c.id} comment={c} />)}
              </div>
            ) : (
              <div className="text-center py-10 text-dark-600">
                <MessageCircle size={32} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">Seja o primeiro a comentar!</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  )
}
