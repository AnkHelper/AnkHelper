import { type CSSProperties, type ReactNode, useEffect, useMemo, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Film,
  Globe2,
  Heart,
  Layers3,
  Search,
  Sparkles,
  Star,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

type AppItem = {
  id: string;
  name: string;
  maker: string;
  category: string;
  rating: string;
  installs: string;
  badge?: string;
  description: string;
  icon: LucideIcon;
  color: string;
  ink: string;
  size?: string;
  imageUrl?: string;
  downloadLink?: string;
};

const apps: AppItem[] = [
  {
    id: 'ronahi',
    name: 'Ronahî',
    maker: 'Dilan Studio',
    category: 'Kurdish',
    rating: '4.9',
    installs: '12.4k',
    badge: 'Editor pick',
    description: 'A focused Kurdish reading room for essays, stories, and new voices from across the region.',
    icon: Sparkles,
    color: '#f2c94c',
    ink: '#28263d',
  },
  {
    id: 'jot',
    name: 'Jot',
    maker: 'Ava Labs',
    category: 'Productivity',
    rating: '4.8',
    installs: '8.7k',
    badge: 'Fresh',
    description: 'Small notes with enough structure to get out of your way. Built for thoughts in motion.',
    icon: BookOpen,
    color: '#d85a4f',
    ink: '#fff8ea',
  },
  {
    id: 'berbang',
    name: 'Berbang',
    maker: 'Nishtiman',
    category: 'Kurdish',
    rating: '4.7',
    installs: '6.1k',
    badge: 'Local',
    description: 'The daily Kurdish language companion: words, phrases, and a little context for every day.',
    icon: Globe2,
    color: '#4d816e',
    ink: '#fff8ea',
  },
  {
    id: 'frame',
    name: 'Frame',
    maker: 'Mirova',
    category: 'Creative',
    rating: '4.6',
    installs: '4.9k',
    description: 'A quiet workspace for collecting references and turning loose ideas into visual direction.',
    icon: Film,
    color: '#e7b6a2',
    ink: '#28263d',
  },
  {
    id: 'sibe',
    name: 'Sibe',
    maker: 'Rê Studio',
    category: 'Wellbeing',
    rating: '4.8',
    installs: '3.8k',
    badge: 'New',
    description: 'Gentle evening rituals, short reflections, and a softer place to land at the end of the day.',
    icon: Heart,
    color: '#b9cdb0',
    ink: '#28263d',
  },
  {
    id: 'karga',
    name: 'Karga',
    maker: 'Kawa Works',
    category: 'Work',
    rating: '4.5',
    installs: '3.2k',
    description: 'Project notes, decisions, and handoffs that keep small teams moving with less noise.',
    icon: BriefcaseBusiness,
    color: '#7f82a8',
    ink: '#fff8ea',
  },
  {
    id: 'dastan',
    name: 'Dastan',
    maker: 'Mala Press',
    category: 'Kurdish',
    rating: '4.9',
    installs: '2.7k',
    badge: 'Local',
    description: 'A living shelf of Kurdish folklore, oral histories, and stories worth carrying forward.',
    icon: Layers3,
    color: '#dc8d3e',
    ink: '#fff8ea',
  },
  {
    id: 'repair',
    name: 'Repair Kit',
    maker: 'Masa Collective',
    category: 'Tools',
    rating: '4.4',
    installs: '1.8k',
    description: 'Practical guides for fixing, making, and understanding the things you use every day.',
    icon: Wrench,
    color: '#b6d0d0',
    ink: '#28263d',
  },
  {
    id: 'video-star-kurdish',
    name: 'Video Star Kurdish',
    maker: 'AnkHelper',
    category: 'Photo / Video',
    rating: 'New',
    installs: '—',
    badge: 'New',
    description: 'A Kurdish-ready video editing companion for turning photos and clips into something worth sharing.',
    icon: Film,
    color: '#d94138',
    ink: '#fff8ea',
    size: '368 MB',
    downloadLink: 'https://www.mediafire.com/file/keacrjub8o912s9/Video+star+Kurdish.ipa/file',
  },
  {
    id: 'mytv-by-ank',
    name: 'MyTv+ By ANK',
    maker: 'ANK',
    category: 'sport/movie',
    rating: 'New',
    installs: '—',
    badge: 'New',
    description: 'A sports and movie destination for Kurdish viewers, gathered into one easy place to watch.',
    icon: Film,
    color: '#252b42',
    ink: '#fff8ea',
    size: '14.1',
    imageUrl: '/mytv-by-ank.jpg',
    downloadLink: 'https://www.mediafire.com/file/4qe47axd0tadbqy/MyTV%252B_v2.6_38717.ipa/file',
  },
];

const categories = [
  { name: 'All apps', icon: Compass },
  { name: 'Kurdish', icon: Globe2 },
  { name: 'Productivity', icon: Layers3 },
  { name: 'Creative', icon: Sparkles },
  { name: 'Photo / Video', icon: Film },
  { name: 'sport/movie', icon: Film },
  { name: 'Wellbeing', icon: Heart },
  { name: 'Work', icon: BriefcaseBusiness },
  { name: 'Tools', icon: Wrench },
];

const queryClient = new QueryClient();

function IconBox({ app }: { app: AppItem }) {
  const Icon = app.icon;
  const style = { '--icon-bg': app.color, '--icon-ink': app.ink } as CSSProperties;
  return (
    <div className="app-icon" style={style} data-testid={`img-app-icon-${app.id}`}>
      {app.imageUrl ? <img src={app.imageUrl} alt={`${app.name} app icon`} /> : <Icon aria-hidden="true" />}
    </div>
  );
}

function AppCard({
  app,
  onOpen,
  onDownload,
  downloaded,
  index,
}: {
  app: AppItem;
  onOpen: (app: AppItem) => void;
  onDownload: (app: AppItem) => void;
  downloaded: boolean;
  index: number;
}) {
  return (
    <article
      className={`app-card delay-${Math.min(index % 4, 3)}`}
      onClick={() => onOpen(app)}
      data-testid={`card-app-${app.id}`}
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <div className="app-card-top">
        <IconBox app={app} />
        {app.badge && <span className="app-badge">{app.badge}</span>}
      </div>
      <h3>{app.name}</h3>
      <p className="maker">{app.maker}</p>
      <div className="app-card-bottom">
        <span className="app-meta" data-testid={`text-rating-${app.id}`}>
           <Star aria-hidden="true" /> {app.size ?? app.rating}
          <span aria-hidden="true">·</span> {app.category}
        </span>
        <button
          className="download-btn"
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onDownload(app);
          }}
          disabled={downloaded}
          data-testid={`button-download-${app.id}`}
        >
          {downloaded ? <Check aria-hidden="true" /> : <Download aria-hidden="true" />}
          {downloaded ? 'Ready' : 'Get app'}
        </button>
      </div>
    </article>
  );
}

function AppDetail({
  app,
  onClose,
  onDownload,
  downloaded,
}: {
  app: AppItem;
  onClose: () => void;
  onDownload: (app: AppItem) => void;
  downloaded: boolean;
}) {
  return (
    <div className="detail-backdrop" onMouseDown={onClose} data-testid="dialog-app-detail">
      <div
        className="detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="detail-close" type="button" onClick={onClose} aria-label="Close app details" data-testid="button-close-detail">
          <X size={15} />
        </button>
        <div className="detail-head">
          <IconBox app={app} />
          <div>
            <h2 id="detail-title">{app.name}</h2>
            <p>{app.maker} · {app.category}</p>
          </div>
        </div>
        <p className="detail-copy">{app.description} Thoughtfully made for people who care about the tools they keep close.</p>
        <div className="detail-stats">
           <div className="detail-stat"><strong>{app.rating}</strong><span>community rating</span></div>
          <div className="detail-stat"><strong>{app.installs}</strong><span>curious people</span></div>
          <div className="detail-stat"><strong>Free</strong><span>to explore</span></div>
           {app.size && <div className="detail-stat"><strong>{app.size}</strong><span>download size</span></div>}
        </div>
        <button className="download-btn detail-action" type="button" onClick={() => onDownload(app)} disabled={downloaded} data-testid={`button-detail-download-${app.id}`}>
          {downloaded ? <><CheckCircle2 aria-hidden="true" /> Added to your shelf</> : <><Download aria-hidden="true" /> {`Get ${app.name}`}</>}
        </button>
      </div>
    </div>
  );
}

function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All apps');
  const [activeNav, setActiveNav] = useState('Latest');
  const [downloaded, setDownloaded] = useState<string[]>([]);
  const [selectedApp, setSelectedApp] = useState<AppItem | null>(null);
  const [toast, setToast] = useState('');

  const filteredApps = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return apps.filter((app) => {
      const matchesCategory = category === 'All apps' || app.category === category;
      const matchesQuery = !normalized || [app.name, app.maker, app.category, app.description].some((value) => value.toLowerCase().includes(normalized));
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNav = (name: string) => {
    setActiveNav(name);
    if (name === 'Kurdish picks') {
      setCategory('Kurdish');
      scrollTo('collection');
    } else if (name === 'Categories') {
      scrollTo('categories');
    } else {
      setCategory('All apps');
      scrollTo(name === 'Collections' ? 'curated' : 'collection');
    }
  };

  const handleDownload = (app: AppItem) => {
    setDownloaded((current) => current.includes(app.id) ? current : [...current, app.id]);
    setToast(`${app.name} is ready whenever you are.`);
    if (app.downloadLink) {
      window.open(app.downloadLink, '_blank', 'noopener,noreferrer');
    }
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('All apps');
    setActiveNav('Latest');
  };

  return (
    <div className="store-shell">
      <header className="topbar">
        <button className="brand-mark" type="button" onClick={() => { clearFilters(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} data-testid="button-brand-home">
          <span className="brand-symbol" aria-hidden="true"><Sparkles size={15} /></span>
          <span>AnkHelper</span>
        </button>
        <nav className="top-nav" aria-label="Main navigation">
          {['Latest', 'Categories', 'Kurdish picks', 'Collections'].map((item) => (
            <button
              type="button"
              key={item}
              className={activeNav === item ? 'active' : ''}
              onClick={() => handleNav(item)}
              data-testid={`button-nav-${item.toLowerCase().replace(' ', '-')}`}
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <label className="header-search">
            <Search size={15} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find an app" aria-label="Search apps" data-testid="input-header-search" />
          </label>
          <button className="locale-button" type="button" onClick={() => setToast('Kurdish-first discovery, wherever you are.')} data-testid="button-locale">
            <span className="locale-dot" aria-hidden="true" />
            <span>EN / کوردی</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="reveal">
            <div className="eyebrow"><span className="eyebrow-line" /> A better place to begin</div>
            <h1>Useful things,<br /><em>beautifully found.</em></h1>
            <p className="hero-copy">AnkHelper is a considered collection of apps made for curious people, local makers, and the everyday in-between.</p>
            <div className="hero-meta">
              <span><strong>48</strong> makers</span>
              <span><strong>126</strong> good ideas</span>
              <span><strong>1</strong> place to start</span>
            </div>
          </div>
          <div className="hero-stage reveal delay-2" aria-label="Featured app visual">
            <div className="hero-card">
              <div className="hero-card-head"><span className="hero-card-label">Featured today</span><span className="hero-orbit" /></div>
              <h2>Make room<br />for better ideas.</h2>
              <div className="hero-card-foot"><span>Selected by AnkHelper</span><b>FRAME / 04</b></div>
            </div>
            <div className="floating-tile one"><div className="tile-glyph" /></div>
            <div className="floating-tile two"><div className="tile-glyph" /></div>
            <div className="floating-tile three"><div className="tile-glyph" /></div>
          </div>
        </section>

        <section className="search-zone reveal delay-3" aria-label="App search">
          <div className="search-panel">
            <Search size={21} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search apps, makers, or a feeling..." aria-label="Search apps, makers, or a feeling" data-testid="input-search-apps" />
            <span className="search-hint">CTRL K</span>
          </div>
        </section>

        <div className="content-wrap">
          <section className="collection-section" id="categories">
            <p className="section-kicker">Browse by instinct</p>
            <div className="section-heading">
              <h2>What are you<br />in the mood for?</h2>
              <p>{filteredApps.length} apps in your orbit</p>
            </div>
            <div className="category-strip" role="list" data-testid="category-list">
              {categories.map(({ name, icon: Icon }) => (
                <button key={name} type="button" className={`category-chip ${category === name ? 'selected' : ''}`} onClick={() => { setCategory(name); setActiveNav(name === 'Kurdish' ? 'Kurdish picks' : 'Categories'); scrollTo('collection'); }} data-testid={`button-category-${name.toLowerCase().replace(' ', '-')}`}>
                  <Icon aria-hidden="true" /> {name}
                </button>
              ))}
            </div>
          </section>

          <section className="collection-section" id="collection">
            <p className="section-kicker">{query || category !== 'All apps' ? 'Your search' : 'The short list'}</p>
            <div className="section-heading">
              <h2>{query ? `Results for “${query}”` : category === 'All apps' ? 'Worth a closer look' : category}</h2>
              {!query && category === 'All apps' && <p>Updated this week <ArrowUpRight size={14} /></p>}
            </div>
            {filteredApps.length > 0 ? (
              <div className="app-grid" data-testid="app-catalog">
                {filteredApps.map((app, index) => (
                  <AppCard key={app.id} app={app} index={index} onOpen={setSelectedApp} onDownload={handleDownload} downloaded={downloaded.includes(app.id)} />
                ))}
              </div>
            ) : (
              <div className="empty-state" data-testid="empty-search-state">
                <div className="empty-orbit"><Search size={21} /></div>
                <div>
                  <h3>Nothing hiding here yet.</h3>
                  <p>Try a different word, or take the scenic route through all of our categories.</p>
                  <button className="clear-button" type="button" onClick={clearFilters} data-testid="button-clear-filters">Reset the view</button>
                </div>
              </div>
            )}
          </section>

          <section className="feature-band" id="curated">
            <div>
              <p className="section-kicker">The local signal</p>
              <h2>Made near home.<br /><mark>Ready for everywhere.</mark></h2>
            </div>
            <p>From Kurdish language tools to tiny ideas from independent makers, this is where useful meets personal. No clutter. Just a reason to click.</p>
          </section>

          <section className="collection-section" aria-labelledby="new-title">
            <p className="section-kicker">Keep exploring</p>
            <div className="section-heading">
              <h2 id="new-title">More to put<br />on your shelf</h2>
              <p>Small tools, big point of view</p>
            </div>
            <div className="app-grid">
              {apps.slice(4, 8).map((app, index) => (
                <AppCard key={`more-${app.id}`} app={app} index={index + 1} onOpen={setSelectedApp} onDownload={handleDownload} downloaded={downloaded.includes(app.id)} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <span className="footer-brand">AnkHelper</span>
        <span>For the useful, the local, and the quietly brilliant.</span>
        <span className="footer-note"><CheckCircle2 size={13} /> Curated with a human eye</span>
      </footer>

      {toast && <div className="toast-message" role="status" data-testid="status-download-feedback"><CheckCircle2 size={17} /> {toast}</div>}
      {selectedApp && <AppDetail app={selectedApp} onClose={() => setSelectedApp(null)} onDownload={handleDownload} downloaded={downloaded.includes(selectedApp.id)} />}
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;