# LB Indica — Setup Guide

## Stack
- **Frontend**: React + Vite + Tailwind CSS
- **Backend / DB**: Supabase (auth, database, storage)
- **Deploy**: Supabase Hosting ou Vercel/Netlify

---

## 1. Setup do Supabase

1. Acesse [supabase.com](https://supabase.com) e abra seu projeto
2. Vá em **SQL Editor**
3. Cole e execute o conteúdo de `supabase_schema.sql`

---

## 2. Variáveis de ambiente

O arquivo `.env.local` já está configurado com suas chaves:
```
VITE_SUPABASE_URL=https://uxqhdmkvxqnwnheykasj.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_aqui
```

---

## 3. Instalar dependências e rodar

```bash
npm install
npm run dev
```

---

## 4. Tornar-se Admin

Após criar sua conta no site, execute no Supabase SQL Editor:
```sql
UPDATE public.profiles SET role = 'admin' WHERE email = 'seu@email.com';
```

Então acesse `/admin` no site.

---

## 5. Deploy no Supabase Hosting

```bash
npm run build
# Faça upload da pasta dist/ no Supabase Storage ou use Vercel/Netlify
```

Para usar seu domínio próprio, configure no painel do Supabase em **Settings > Custom Domains** ou no seu provedor DNS.

---

## Estrutura do projeto

```
src/
├── components/
│   ├── layout/        # Navbar, Footer, Layout
│   ├── auth/          # ProtectedRoute, AdminRoute
│   └── admin/         # AdminLayout
├── context/
│   └── AuthContext.jsx # Auth global
├── lib/
│   └── supabase.js    # Cliente Supabase
└── pages/
    ├── HomePage.jsx
    ├── BlogPage.jsx / BlogPostPage.jsx
    ├── ProductsPage.jsx / ProductPage.jsx
    ├── LoginPage.jsx / RegisterPage.jsx
    ├── FavoritesPage.jsx / ProfilePage.jsx
    └── admin/
        ├── AdminDashboard.jsx
        ├── AdminProducts.jsx / AdminProductForm.jsx
        ├── AdminBlog.jsx / AdminBlogForm.jsx
        └── AdminUsers.jsx
```

---

## Monetização futura

### Google AdSense
Adicione no `index.html`:
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXX" crossorigin="anonymous"></script>
```

### Links de afiliado
Os links já são marcados com `rel="noopener noreferrer sponsored"` conforme boas práticas de SEO.
