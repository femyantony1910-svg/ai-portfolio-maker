# PortYou - AI-Powered Portfolio Maker

A production-ready, full-stack web application that helps developers and creators build stunning, professional portfolios in minutes. Powered by Claude AI, built with Next.js 14, and deployed on Vercel.

![PortYou](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-06B6D4?style=for-the-badge&logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?style=for-the-badge&logo=supabase)

## 🚀 Features

- **AI-Powered Generation** - Describe yourself in plain English and Claude generates your entire portfolio
- **Live Preview** - See changes in real-time as you build your portfolio
- **Multi-Step Builder** - Wizard-style form for manual portfolio creation
- **4 Beautiful Themes**
  - Minimal: Clean, professional, distraction-free
  - Creative: Bold, vibrant, artistic
  - Dark: Modern dark mode optimized
  - Glassmorphism: Contemporary glass effect design
- **Fully Responsive** - Works flawlessly on mobile, tablet, and desktop
- **PDF Export** - Download your portfolio as PDF using browser print
- **Portfolio Management** - Dashboard to view, edit, duplicate, and delete portfolios
- **Streaming Responses** - Real-time AI response streaming for smooth UX
- **Shareable Links** - Generate unique URLs for each portfolio
- **View Tracking** - See how many people viewed your portfolio
- **Micro-interactions** - Smooth animations using Framer Motion
- **Dark Mode First** - Beautiful dark UI with light mode support

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14 (App Router) |
| **Language** | TypeScript 5.0 |
| **Styling** | Tailwind CSS 4.0 |
| **Animations** | Framer Motion |
| **UI Components** | Custom components + Lucide icons |
| **Backend** | Next.js API Routes |
| **AI** | Anthropic Claude API (claude-sonnet-4-20250514) |
| **Database** | Supabase (PostgreSQL) |
| **Deployment** | Vercel |

## 📋 Project Structure

```
portyou/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Landing page
│   │   ├── layout.tsx                # Root layout
│   │   ├── builder/page.tsx          # Manual portfolio builder
│   │   ├── ai-generator/page.tsx     # AI chat generator
│   │   ├── dashboard/page.tsx        # Portfolio management
│   │   ├── portfolio/
│   │   │   ├── [slug]/page.tsx       # Portfolio viewer
│   │   │   └── not-found.tsx         # 404 page
│   │   ├── api/
│   │   │   ├── generate/route.ts     # Claude AI endpoint
│   │   │   └── portfolio/route.ts    # CRUD operations
│   │   └── globals.css               # Global styles & themes
│   ├── components/
│   │   ├── ui/                       # Reusable UI components
│   │   ├── portfolio/Themes.tsx      # 4 theme renderers
│   │   └── Navigation.tsx            # Header navigation
│   └── lib/
│       ├── types.ts                  # TypeScript definitions
│       ├── claude.ts                 # Claude API utilities
│       ├── supabase.ts               # Supabase client
│       └── utils.ts                  # Helper functions
├── public/                           # Static assets
├── .env.local                        # Environment variables
└── package.json
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Anthropic API key
- Supabase account
- Vercel account (for deployment)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
```bash
# Create .env.local file with:
ANTHROPIC_API_KEY=your_anthropic_api_key_here
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Supabase Database Setup

#### Create Table
```sql
create table portfolios (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  name text,
  data jsonb not null,
  theme text default 'dark',
  views int default 0,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

create index portfolios_slug_idx on portfolios(slug);
```

#### Enable Row Level Security (RLS)
```sql
alter table portfolios enable row level security;

create policy "portfolios are viewable by everyone"
  on portfolios for select
  using (true);

create policy "portfolios can be created"
  on portfolios for insert
  with check (true);

create policy "portfolios can be updated"
  on portfolios for update
  using (true);

create policy "portfolios can be deleted"
  on portfolios for delete
  using (true);
```

### 4. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 🎯 Key Features Explained

### AI Portfolio Generator
- Chat-style interface with Claude
- Real-time streaming responses
- Auto-extracts structured portfolio data
- Supports refinement prompts
- One-click use in builder

### Live Preview Panel
- Real-time updates as you type
- Shows preview of all portfolio sections
- Quick navigation to full view

### Portfolio Themes
All themes are fully responsive and production-ready:
- **Minimal**: Professional, clean aesthetic
- **Dark**: Modern dark mode with gradients
- **Creative**: Bold, artistic layout
- **Glassmorphism**: Contemporary glass effect

### PDF Export
- Uses browser print functionality
- Beautifully formatted output
- Print CSS for optimal formatting

## 📡 API Endpoints

### `POST /api/generate`
Generate portfolio using Claude AI with streaming.

### `GET /api/portfolio`
Fetch all portfolios or single portfolio by slug.

### `POST /api/portfolio`
Create/update a portfolio.

### `DELETE /api/portfolio?slug=name`
Delete a portfolio.

## 🚀 Deploy to Vercel

### 1. Push to GitHub
```bash
git remote add origin https://github.com/yourusername/portyou.git
git push origin main
```

### 2. Import on Vercel
- Go to vercel.com
- Click "New Project"
- Select your repo

### 3. Add Environment Variables
In Vercel Dashboard:
- `ANTHROPIC_API_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_APP_URL`=your Vercel URL

### 4. Deploy
Auto-deploys on push to main branch.

## 💻 Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

## 🎨 Component Structure

### UI Components (`src/components/ui/`)
- `Button.tsx` - Primary CTA button
- `Input.tsx` - Text input with label and error
- `Card.tsx` - Container with variants
- `Textarea.tsx` - Multi-line text input
- `Badge.tsx` - Tags and labels

### Page Components
- `Navigation.tsx` - Header navigation
- `Themes.tsx` - 4 different portfolio renderers

## 📚 Technology Highlights

### Why These Technologies?
- **Next.js 14** - Best React framework for full-stack
- **TypeScript** - Catch bugs early, better DX
- **Tailwind CSS** - Rapid UI development
- **Framer Motion** - Smooth, performant animations
- **Supabase** - Open-source Firebase alternative
- **Claude AI** - State-of-the-art reasoning model
- **Vercel** - Native Next.js deployment platform

## 🔐 Security

- Environment variables never exposed to client
- Row Level Security enabled on database
- CORS handled by Supabase
- Input validation on API routes
- Rate limiting ready (add if needed)

## 📈 Performance

- Image optimization with Next.js
- Code splitting and lazy loading
- Streaming SSE for AI responses
- LocalStorage caching
- Fast refresh for development
- Production builds optimized

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Build errors | `rm -rf .next && npm install && npm run build` |
| Supabase connection | Check `.env.local` and project status |
| Claude API errors | Verify API key and rate limits |
| Styles not loading | Restart dev server |

## 📝 API Documentation

### Generate Portfolio (Streaming)
```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"description": "I am a..."}'
```

Response: Server-Sent Events stream

### Save Portfolio
```bash
curl -X POST http://localhost:3000/api/portfolio \
  -H "Content-Type: application/json" \
  -d '{
    "slug": "john-doe",
    "name": "John Doe",
    "role": "Developer",
    "bio": "...",
    "data": {...},
    "theme": "dark"
  }'
```

## 🎓 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Claude API Docs](https://docs.anthropic.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Framer Motion Docs](https://www.framer.com/motion)

## 📄 License

MIT - Feel free to fork and modify for personal or commercial use.

## 🙏 Credits

Built as a portfolio project to showcase full-stack development capabilities.

---

**[View Live Demo](#)** | **[GitHub](#)** | **Made with ❤️**
