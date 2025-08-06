# PulseWire - AI-Powered Tech News Platform

PulseWire is a hyper-personalized, real-time, AI-summarized tech and startup news platform designed for founders, investors, and tech professionals. Built with Next.js, TypeScript, and a Neobrutalist UI design system.

## 🚀 Features

### Core Features
- **AI-Powered Summarization**: GPT-4 powered summaries in TL;DR, Medium, and Detailed formats
- **Personalized Feed**: ML-driven content ranking based on user interests and engagement
- **Real-time Trending**: Live trending topics and viral content detection
- **Company Tracker**: Track specific companies and get notified of major updates
- **Smart Notifications**: Real-time alerts for funding rounds, acquisitions, layoffs
- **Digest Generator**: AI-curated daily/weekly digests delivered via email

### News Sources
- TechCrunch, Product Hunt, Hacker News, The Verge
- Twitter (X), Reddit (r/startups, r/technology)
- Real-time API integrations and web scraping

### AI Features
- **Content Scoring**: Algorithmic scoring based on trending velocity, source authority, recency
- **Smart Categorization**: Automatic tagging (AI, Web3, VC, SaaS, etc.)
- **Personalization Engine**: Vector embeddings and ML re-ranking
- **Sentiment Analysis**: AI-powered sentiment scoring for articles

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Smooth animations
- **React Query** - Server state management

### Backend & AI
- **Supabase** - Database, authentication, and real-time features
- **OpenAI GPT-4** - AI summarization and content analysis
- **Puppeteer/Cheerio** - Web scraping for news sources
- **Redis** - Caching and session management
- **Elasticsearch** - Full-text search and analytics

### Infrastructure
- **Vercel** - Frontend hosting and deployment
- **Supabase** - Backend hosting and database
- **Firebase** - Push notifications
- **SendGrid/Mailgun** - Email delivery
- **OneSignal** - Mobile notifications

## 🎨 Design System

Built with a **Neobrutalist UI design** featuring:
- Bold typography with Geist Sans font
- High contrast black borders and shadows
- Glassmorphic effects with backdrop blur
- Rounded corners and playful animations
- Clean, spacious layouts with excellent readability

## 📱 Pages & Components

### Main Pages
- **Home Feed** (`/`) - Personalized news feed with trending ticker
- **Company Profile** (`/company/[id]`) - Detailed company information and news
- **Settings** (`/settings`) - User preferences and account management

### Key Components
- `NewsCard` - Article display with AI summaries and engagement metrics
- `TrendingTicker` - Real-time scrolling trending topics
- `CompanyTracker` - Company tracking and management
- `DigestGenerator` - AI-curated digest creation
- `NotificationCenter` - Real-time notification management

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm
- Supabase account
- OpenAI API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/pulsewire.git
cd pulsewire
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Add your environment variables:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Email (SendGrid or Mailgun)
SENDGRID_API_KEY=your_sendgrid_key
# or
MAILGUN_API_KEY=your_mailgun_key
MAILGUN_DOMAIN=your_domain

# Push Notifications
ONESIGNAL_APP_ID=your_onesignal_app_id
ONESIGNAL_REST_API_KEY=your_onesignal_key

# Redis (optional)
REDIS_URL=your_redis_url
```

4. **Set up the database**
```bash
# Run Supabase migrations
pnpm supabase db push
```

5. **Start the development server**
```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 🏗️ Architecture

### Data Flow
1. **News Ingestion**: Automated scrapers collect news from various sources
2. **AI Processing**: GPT-4 analyzes and summarizes content
3. **Personalization**: ML models rank content based on user preferences
4. **Delivery**: Real-time updates via WebSocket and scheduled digests

### Key Services
- **News Aggregator**: Scrapes and processes news sources
- **AI Summarizer**: Generates summaries and categorizes content
- **Personalization Engine**: Ranks content for individual users
- **Notification Service**: Manages real-time alerts and digests
- **Analytics Service**: Tracks engagement and user behavior

## 📊 Features in Detail

### AI Summarization
- **TL;DR** (50 words): Quick overview for busy professionals
- **Medium** (200 words): Balanced summary with key details
- **Detailed** (600 words): Comprehensive analysis with context

### Personalization
- **Interest Tags**: User-defined topics and categories
- **Company Tracking**: Follow specific companies for updates
- **Engagement Learning**: ML model learns from user interactions
- **Smart Filtering**: Mute/hide preferences and boost settings

### Notifications
- **Real-time Alerts**: Instant notifications for breaking news
- **Funding Rounds**: Track investment announcements
- **Acquisitions**: Monitor M&A activity
- **Layoffs**: Stay informed about workforce changes
- **Viral Content**: Get notified when topics go viral

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Core news aggregation and display
- ✅ AI summarization and categorization
- ✅ Basic personalization
- ✅ Company tracking
- ✅ Real-time notifications

### Phase 2 (Next)
- 🔄 Advanced ML personalization
- 🔄 Social features (comments, sharing)
- 🔄 Mobile app development
- 🔄 API for third-party integrations
- 🔄 Advanced analytics dashboard

### Phase 3 (Future)
- 📋 Enterprise features
- 📋 White-label solutions
- 📋 Advanced AI features
- 📋 International expansion
- 📋 Video content support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Radix UI](https://www.radix-ui.com/)
- AI powered by [OpenAI](https://openai.com/)
- Database by [Supabase](https://supabase.com/)

## 📞 Support

For support, email support@pulsewire.com or join our [Discord community](https://discord.gg/pulsewire).

---

**PulseWire** - Eliminating noise, surfacing what matters, giving you complete clarity on fast-moving tech ecosystems. 