interface SeoPayload {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>[];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applySeoHead({
  title,
  description,
  canonicalPath,
  keywords,
  ogType = 'article',
  jsonLd = [],
}: SeoPayload) {
  document.title = title;

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://pthomedelhi.co.in';
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${origin}${normalizedPath}`;

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  setMetaTag('name', 'description', description);
  setMetaTag('property', 'og:type', ogType);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', 'SouthDelhi Physio');
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);

  if (keywords && keywords.length > 0) {
    setMetaTag('name', 'keywords', keywords.join(', '));
  }

  // Replace dynamic JSON-LD structured data scripts cleanly on route change
  document.head.querySelectorAll('script[data-dynamic-seo="true"]').forEach((node) => node.remove());

  jsonLd.forEach((schema) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-dynamic-seo', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
}

export function buildBusinessSchema(origin: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: 'SouthDelhi Physio',
    medicalSpecialty: 'Physiotherapy',
    url: origin,
    description:
      'Certified 1-on-1 physiotherapy at home across South Delhi covering spinal care, sciatica, joint rehabilitation, neurological recovery, sports injuries, post-operative care, and geriatric physiotherapy.',
    areaServed: [
      'Greater Kailash',
      'Defence Colony',
      'Hauz Khas',
      'Saket',
      'Vasant Vihar',
      'Green Park',
      'Lajpat Nagar',
      'Malviya Nagar',
      'Chittaranjan Park',
      'Kalkaji',
      'South Delhi',
    ],
  };
}
