import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SeoProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  image?: string;
  imageAlt?: string;
  type?: string;
  keywords?: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const DEFAULT_TITLE = 'Zevora Custom | Custom T-Shirts & Branded Apparel in Sri Lanka';
const DEFAULT_DESCRIPTION = "From Local Impact to Global Reach — Sri Lanka's premier custom t-shirt and apparel manufacturer. Combed cotton t-shirts, corporate pique polos, sports jerseys, hoodies, and uniform printing with Italian inks & embroidery. Islandwide delivery and worldwide export.";
const DEFAULT_IMAGE = 'https://zevoracustom.lk/og-image.jpg';
const DEFAULT_IMAGE_ALT = 'Zevora Custom — From Local Impact to Global Reach | Custom Apparel Manufacturer in Sri Lanka';
const BASE_CANONICAL = 'https://zevoracustom.lk';

function setMetaTag(name: string, content: string, isProperty = false) {
  const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (isProperty) {
      el.setAttribute('property', name);
    } else {
      el.setAttribute('name', name);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function SeoHead({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  canonicalPath,
  image = DEFAULT_IMAGE,
  imageAlt = DEFAULT_IMAGE_ALT,
  type = 'website',
  keywords,
  noindex = false,
  breadcrumbs,
  jsonLd
}: SeoProps) {
  const location = useLocation();
  const path = canonicalPath || location.pathname;
  const canonicalUrl = `${BASE_CANONICAL}${path === '/' ? '/' : path.replace(/\/$/, '')}`;
  const jsonLdKey = JSON.stringify({ breadcrumbs, jsonLd });

  useEffect(() => {
    // 1. Title
    document.title = title;
    setMetaTag('title', title);

    // 2. Description & Keywords
    setMetaTag('description', description);
    if (keywords) {
      setMetaTag('keywords', keywords);
    }

    // Robots
    if (noindex) {
      setMetaTag('robots', 'noindex, nofollow');
      setMetaTag('googlebot', 'noindex, nofollow');
      setMetaTag('bingbot', 'noindex, nofollow');
    } else {
      const directive = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
      setMetaTag('robots', directive);
      setMetaTag('googlebot', directive);
      setMetaTag('bingbot', directive);
    }

    // 3. Canonical URL
    setCanonical(canonicalUrl);

    // 4. Open Graph
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:url', canonicalUrl, true);
    setMetaTag('og:image', image, true);
    setMetaTag('og:image:secure_url', image, true);
    setMetaTag('og:image:alt', imageAlt, true);
    setMetaTag('og:type', type, true);

    // 5. Twitter Card
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', image);
    setMetaTag('twitter:image:alt', imageAlt);
    setMetaTag('twitter:url', canonicalUrl);

    // 6. Per-page JSON-LD (BreadcrumbList + custom schemas)
    const existingScript = document.querySelector<HTMLScriptElement>('script[data-seo-head="true"]');
    if (existingScript) {
      existingScript.remove();
    }

    const graph: Record<string, unknown>[] = [];
    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${BASE_CANONICAL}${crumb.path === '/' ? '/' : crumb.path}`
        }))
      });
    }

    if (jsonLd) {
      if (Array.isArray(jsonLd)) {
        graph.push(...jsonLd);
      } else {
        graph.push(jsonLd);
      }
    }

    let scriptEl: HTMLScriptElement | null = null;
    if (graph.length > 0) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-seo-head', 'true');
      scriptEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph
      });
      document.head.appendChild(scriptEl);
    }

    return () => {
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
    };
  }, [title, description, canonicalUrl, image, imageAlt, type, keywords, noindex, jsonLdKey]);

  return null;
}
