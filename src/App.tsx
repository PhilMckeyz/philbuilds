import { useCallback, useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ArchitectureModal } from './components/ArchitectureModal';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PixelCursorPattern } from './components/PixelCursorPattern';
import { PixelLoader } from './components/PixelLoader';
import { ProjectsView } from './components/ProjectsView';
import { PageView, ProjectDomain, ProjectItem } from './data/portfolio';

function getInitialPage(): PageView {
  if (typeof window === 'undefined') return 'about';
  return window.location.hash === '#projects' ? 'projects' : 'about';
}

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [activePage, setActivePage] = useState<PageView>(getInitialPage);
  const [projectFilter, setProjectFilter] = useState<ProjectDomain>('all');
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactChannel, setContactChannel] = useState<'email' | 'github' | 'linkedin'>('email');

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  useEffect(() => {
    document.title =
      activePage === 'about'
        ? 'About Me — Philip Owolana'
        : 'Projects — Philip Owolana';
  }, [activePage]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(window.location.hash === '#projects' ? 'projects' : 'about');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageView, filter?: ProjectDomain) => {
    setActivePage(page);
    if (filter !== undefined) {
      setProjectFilter(filter);
    } else if (page === 'projects') {
      setProjectFilter('all');
    }
    const targetHash = page === 'projects' ? '#projects' : '#about';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openContact = (channel: 'email' | 'github' | 'linkedin' = 'email') => {
    setContactChannel(channel);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body relative">
      {showLoader ? <PixelLoader onComplete={handleLoaderComplete} /> : null}
      <PixelCursorPattern />

      <Header
        activePage={activePage}
        onNavigate={(page) => navigateTo(page)}
        onOpenContact={() => openContact('email')}
      />

      {activePage === 'about' ? (
        <AboutView
          onExploreProjects={(initialFilter) => navigateTo('projects', initialFilter)}
          onOpenContact={() => openContact('email')}
        />
      ) : (
        <ProjectsView
          activeFilter={projectFilter}
          onChangeFilter={setProjectFilter}
          onInspectProject={setInspectedProject}
        />
      )}

      <Footer
        compactPadding={activePage === 'about'}
        onOpenContact={(channel) => openContact(channel)}
      />

      <ArchitectureModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        highlightedChannel={contactChannel}
      />
    </div>
  );
}
