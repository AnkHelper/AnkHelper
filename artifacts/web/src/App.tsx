import { type CSSProperties, type ReactNode, useEffect, useMemo, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Film,
  Search,
  Sparkles,
  Star,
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
    id: 'video-star-kurdish',
    name: 'Video Star Kurdish',
    maker: 'AnkHelper',
    category: 'Wêne / Vîdyo',
    rating: 'Nû',
    installs: '—',
    badge: 'Nû',
    description: 'Hevalekî sererastkirina vîdyoyan e ji bo guherandina wêneyan û klîpan bo tiştekî ku hêjayî parvekirinê ye.',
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
    category: 'Werzîş / Fîlm',
    rating: 'Nû',
    installs: '—',
    badge: 'Nû',
    description: 'Cihek ji bo werzîş û fîlman ji bo temaşevanên Kurd, hemû di cihêkî hêsan de.',
    icon: Film,
    color: '#252b42',
    ink: '#fff8ea',
    size: '14.1',
    imageUrl: '/mytv-by-ank.jpg',
    downloadLink: 'https://www.mediafire.com/file/4qe47axd0tadbqy/MyTV%252B_v2.6_38717.ipa/file',
  },
];

const categories = [
  { name: 'Hemû sepan', icon: Compass },
  { name: 'Wêne / Vîdyo', icon: Film },
  { name: 'Werzîş / Fîlm', icon: Film },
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
         <button className="detail-close" type="button" onClick={onClose} aria-label="Agahiyên sepanê bigire" data-testid="button-close-detail">
          <X size={15} />
        </button>
        <div className="detail-head">
          <IconBox app={app} />
          <div>
            <h2 id="detail-title">{app.name}</h2>
            <p>{app.maker} · {app.category}</p>
          </div>
        </div>
         <p className="detail-copy">{app.description} Bi baldarî ji bo mirovên ku amûrên xwe yên rojane biha dibînin hatiye çêkirin.</p>
        <div className="detail-stats">
            <div className="detail-stat"><strong>{app.rating}</strong><span>Nirxa civakê</span></div>
           <div className="detail-stat"><strong>{app.installs}</strong><span>mirovên meraqdar</span></div>
           <div className="detail-stat"><strong>Belaş</strong><span>ji bo keşfê</span></div>
            {app.size && <div className="detail-stat"><strong>{app.size}</strong><span>Mezinahiya daxistinê</span></div>}
        </div>
        <button className="download-btn detail-action" type="button" onClick={() => onDownload(app)} disabled={downloaded} data-testid={`button-detail-download-${app.id}`}>
           {downloaded ? <><CheckCircle2 aria-hidden="true" /> Li refa te zêde bû</> : <><Download aria-hidden="true" /> {`${app.name} bistîne`}</>}
        </button>
      </div>
    </div>
  );
}

function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Hemû sepan');
  const [activeNav, setActiveNav] = useState('Nûtirîn');
  const [downloaded, setDownloaded] = useState<string[]>([]);
  const [selectedApp, setSelectedApp] = useState<AppItem | null>(null);
  const [toast, setToast] = useState('');

  const filteredApps = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return apps.filter((app) => {
       const matchesCategory = category === 'Hemû sepan' || app.category === category;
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
    if (name === 'Kategorî') {
      scrollTo('categories');
    } else {
      setCategory('Hemû sepan');
      scrollTo(name === 'Koleksiyon' ? 'curated' : 'collection');
    }
  };

  const handleDownload = (app: AppItem) => {
    setDownloaded((current) => current.includes(app.id) ? current : [...current, app.id]);
    setToast(`${app.name} amade ye, dema tu amade bî.`);
    if (app.downloadLink) {
      window.open(app.downloadLink, '_blank', 'noopener,noreferrer');
    }
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('Hemû sepan');
    setActiveNav('Nûtirîn');
  };

  return (
    <div className="store-shell">
      <header className="topbar">
        <button className="brand-mark" type="button" onClick={() => { clearFilters(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} data-testid="button-brand-home">
          <span className="brand-symbol" aria-hidden="true"><Sparkles size={15} /></span>
          <span>AnkHelper</span>
        </button>
          <nav className="top-nav" aria-label="Rêveberiya sereke">
          {['Nûtirîn', 'Kategorî', 'Koleksiyon'].map((item) => (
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
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Sepanekê bibîne" aria-label="Li sepanan bigere" data-testid="input-header-search" />
          </label>
          <button className="locale-button" type="button" onClick={() => setToast('Dîtina sepanan bi pêşengiya Kurdî, li ku tu yî.')} data-testid="button-locale">
            <span className="locale-dot" aria-hidden="true" />
            <span>Badînî</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="reveal">
             <div className="eyebrow"><span className="eyebrow-line" /> Cihêkî baştir ji bo destpêkirinê</div>
             <h1>Tiştên bikêr,<br /><em>bi awayekî xweşik hatine dîtin.</em></h1>
             <p className="hero-copy">AnkHelper komekî hilbijartî ya sepanan e, ji bo mirovên meraqdar, çêkerên herêmî û jiyana rojane.</p>
            <div className="hero-meta">
              <span><strong>{apps.length}</strong> sepan</span>
              <span><strong>{categories.length - 1}</strong> kategorî</span>
              <span><strong>1</strong> cih ji bo destpêkirinê</span>
            </div>
          </div>
          <div className="hero-stage reveal delay-2" aria-label="Dîmena sepana hilbijartî">
            <div className="hero-card">
              <div className="hero-card-head"><span className="hero-card-label">Îro hat hilbijartin</span><span className="hero-orbit" /></div>
              <h2>Ji bo ramanên<br />baştir cih vekin.</h2>
              <div className="hero-card-foot"><span>Ji aliyê AnkHelper ve hat hilbijartin</span><b>ANK / 04</b></div>
            </div>
            <div className="floating-tile one"><div className="tile-glyph" /></div>
            <div className="floating-tile two"><div className="tile-glyph" /></div>
            <div className="floating-tile three"><div className="tile-glyph" /></div>
          </div>
        </section>

         <section className="search-zone reveal delay-3" aria-label="Lêgerîna sepanan">
          <div className="search-panel">
            <Search size={21} aria-hidden="true" />
             <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Di nav sepanan, çêkeran an hestekê de bigere..." aria-label="Di nav sepanan, çêkeran an hestekê de bigere" data-testid="input-search-apps" />
            <span className="search-hint">CTRL K</span>
          </div>
        </section>

        <div className="content-wrap">
           <section className="collection-section" id="categories">
             <p className="section-kicker">Li gorî hesta xwe bigere</p>
            <div className="section-heading">
               <h2>Tu niha çi<br />dixwazî?</h2>
               <p>{filteredApps.length} sepanên li ber destê te</p>
            </div>
            <div className="category-strip" role="list" data-testid="category-list">
              {categories.map(({ name, icon: Icon }) => (
                <button key={name} type="button" className={`category-chip ${category === name ? 'selected' : ''}`} onClick={() => { setCategory(name); setActiveNav('Categories'); scrollTo('collection'); }} data-testid={`button-category-${name.toLowerCase().replace(' ', '-')}`}>
                  <Icon aria-hidden="true" /> {name}
                </button>
              ))}
            </div>
          </section>

          <section className="collection-section" id="collection">
             <p className="section-kicker">{query || category !== 'Hemû sepan' ? 'Lêgerîna te' : 'Lîsteya kurt'}</p>
            <div className="section-heading">
               <h2>{query ? `Encamên “${query}”` : category === 'Hemû sepan' ? 'Hêjayî nêrîna nêzîk e' : category}</h2>
               {!query && category === 'Hemû sepan' && <p>Vê heftê hate nûkirin <ArrowUpRight size={14} /></p>}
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
                   <h3>Hê tiştek li vir veşartî tune ye.</h3>
                   <p>Peyvekî din biceribîne, an jî di nav kategoriyên me de bigere.</p>
                   <button className="clear-button" type="button" onClick={clearFilters} data-testid="button-clear-filters">Dîmenê nûve saz bike</button>
                </div>
              </div>
            )}
          </section>

          <section className="feature-band" id="curated">
            <div>
              <p className="section-kicker">Nîşana herêmî</p>
              <h2>Li nêzî malê hat çêkirin.<br /><mark>Amade ye ji bo her derê.</mark></h2>
            </div>
           <p>From creative edits to sports and movie nights, AnkHelper keeps your essentials in one useful place. No clutter. Just a reason to click.</p>
          </section>
        </div>
      </main>

      <footer className="footer">
        <span className="footer-brand">AnkHelper</span>
        <span>Ji bo tiştên bikêr, herêmî û bi hêdî balkêş.</span>
        <span className="footer-note"><CheckCircle2 size={13} /> Bi çavê mirovekî hat hilbijartin</span>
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