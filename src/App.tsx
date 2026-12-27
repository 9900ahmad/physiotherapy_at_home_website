import { useCallback, useEffect, useMemo, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { getCategoryHubByPath } from './data/categories';
import { getConditionByPath } from './data/conditionsIndex';
import { applySeoHead, getSeo } from './lib/seo';
import { BookVisitPage } from './pages/BookVisitPage';
import { CategoryHubPage } from './pages/CategoryHubPage';
import { ConditionDetailPage } from './pages/ConditionDetailPage';
import { ConditionsDirectoryPage } from './pages/ConditionsDirectoryPage';
import { HomePage } from './pages/HomePage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';

function getInitialRoute() {
  if (typeof window === 'undefined') return { pathname: '/', search: '' };
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

export default function App({initialPath}: {initialPath?:string}) {
  const [route, setRoute] = useState(() => initialPath ? {pathname:initialPath,search:""} : getInitialRoute());

  const navigate = useCallback((to: string) => {
    const [rawPath, rawSearch] = to.split('?');
    const normalizedPath =
      rawPath === '/' ? '/' : rawPath.endsWith('/') ? rawPath : `${rawPath}/`;
    const nextUrl = rawSearch ? `${normalizedPath}?${rawSearch}` : normalizedPath;

    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', nextUrl);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setRoute({
      pathname: normalizedPath,
      search: rawSearch ? `?${rawSearch}` : '',
    });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute({
        pathname: window.location.pathname || '/',
        search: window.location.search || '',
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const matchedCondition = useMemo(
    () => getConditionByPath(route.pathname),
    [route.pathname]
  );

  const matchedHub = useMemo(
    () => getCategoryHubByPath(route.pathname),
    [route.pathname]
  );

  const normalizedPathname =
    route.pathname === '/'
      ? '/'
      : route.pathname.endsWith('/')
      ? route.pathname
      : `${route.pathname}/`;

  const preselectedTopic = useMemo(() => {
    if (!route.search) return undefined;
    return new URLSearchParams(route.search).get('topic') ?? undefined;
  }, [route.search]);

  useEffect(() => { applySeoHead(getSeo(normalizedPathname)); }, [normalizedPathname]);

  let content = normalizedPathname === '/' ? <HomePage onNavigate={navigate} /> : <main className="mx-auto max-w-6xl px-5 py-16"><h1 className="font-serif text-3xl font-semibold">Page not found</h1><p className="mt-4">This page was not found. <a className="underline text-[#0f6b66]" href="/conditions/">Browse condition guides</a> or <a className="underline text-[#0f6b66]" href="/">return home</a>.</p></main>;
  if (matchedCondition) {
    content = <ConditionDetailPage page={matchedCondition} onNavigate={navigate} />;
  } else if (matchedHub) {
    content = <CategoryHubPage hub={matchedHub} onNavigate={navigate} />;
  } else if (normalizedPathname === '/conditions/') {
    content = <ConditionsDirectoryPage onNavigate={navigate} />;
  } else if (normalizedPathname === '/south-delhi-service-areas/') {
    content = <ServiceAreasPage onNavigate={navigate} />;
  } else if (normalizedPathname === '/book-home-visit/') {
    content = <BookVisitPage onNavigate={navigate} preselectedSlug={preselectedTopic} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f9f8] text-[#162a2c]">
      <SiteHeader currentPath={normalizedPathname} onNavigate={navigate} />
      <div className="flex-1">{content}</div>
      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
