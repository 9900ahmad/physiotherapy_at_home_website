import { useCallback, useEffect, useMemo, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { getCategoryHubByPath } from './data/categories';
import { ALL_CONDITIONS, getConditionByPath } from './data/conditionsIndex';
import { applySeoHead, buildBusinessSchema } from './lib/seo';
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

export default function App() {
  const [route, setRoute] = useState(getInitialRoute);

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

  useEffect(() => {
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://pthomedelhi.co.in';
    const businessSchema = buildBusinessSchema(origin);

    if (matchedCondition) {
      applySeoHead({
        title: matchedCondition.metaTitle,
        description: matchedCondition.metaDescription,
        canonicalPath: matchedCondition.canonicalPath,
        keywords: [matchedCondition.primaryKeyword, ...matchedCondition.supportingKeywords],
        ogType: 'article',
        jsonLd: [
          businessSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'MedicalWebPage',
            name: matchedCondition.h1,
            description: matchedCondition.metaDescription,
            url: `${origin}${matchedCondition.canonicalPath}`,
            about: {
              '@type': 'MedicalCondition',
              name: matchedCondition.shortTitle,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: matchedCondition.categoryName,
                item: `${origin}${matchedCondition.categoryHubPath}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: matchedCondition.shortTitle,
                item: `${origin}${matchedCondition.canonicalPath}`,
              },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: matchedCondition.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      });
      return;
    }

    if (matchedHub) {
      applySeoHead({
        title: matchedHub.metaTitle,
        description: matchedHub.metaDescription,
        canonicalPath: matchedHub.path,
        ogType: 'website',
        jsonLd: [
          businessSchema,
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: matchedHub.name,
                item: `${origin}${matchedHub.path}`,
              },
            ],
          },
        ],
      });
      return;
    }

    if (normalizedPathname === '/conditions/') {
      applySeoHead({
        title: 'All 30 Standalone Physiotherapy Condition Pages | SouthDelhi Physio',
        description:
          'Browse 30 standalone home physiotherapy condition pages covering spinal pain, sciatica, joint OA, neuro rehab, sports injuries, post-op recovery, and senior care.',
        canonicalPath: '/conditions/',
        ogType: 'website',
        jsonLd: [businessSchema],
      });
      return;
    }

    if (normalizedPathname === '/south-delhi-service-areas/') {
      applySeoHead({
        title: 'South Delhi Home Physiotherapy Service Areas | Localities',
        description:
          'Doorstep 1-on-1 physiotherapy coverage across Greater Kailash, Defence Colony, Hauz Khas, Saket, Vasant Vihar, Green Park, Lajpat Nagar, Malviya Nagar, and CR Park.',
        canonicalPath: '/south-delhi-service-areas/',
        ogType: 'website',
        jsonLd: [businessSchema],
      });
      return;
    }

    if (normalizedPathname === '/book-home-visit/') {
      applySeoHead({
        title: 'Book Physiotherapy at Home in South Delhi | Assessment',
        description:
          'Request a certified 1-on-1 home physiotherapy assessment across South Delhi in your preferred morning, midday, or evening slot.',
        canonicalPath: '/book-home-visit/',
        ogType: 'website',
        jsonLd: [businessSchema],
      });
      return;
    }

    applySeoHead({
      title: 'SouthDelhi Physio – Physiotherapy at Home Across South Delhi',
      description:
        'Certified 1-on-1 physiotherapy at home across South Delhi for sciatica, slip disc, knee OA, frozen shoulder, stroke recovery, sports injuries, post-surgery rehab, and senior care.',
      canonicalPath: '/',
      ogType: 'website',
      jsonLd: [
        businessSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: ALL_CONDITIONS.slice(0, 12).map((cond) => ({
            '@type': 'Question',
            name: cond.faqs[0].question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: cond.faqs[0].answer,
            },
          })),
        },
      ],
    });
  }, [matchedCondition, matchedHub, normalizedPathname]);

  let content = <HomePage onNavigate={navigate} />;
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
