import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export interface SeoProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  image?: string;
  type?: string;
  keywords?: string;
  noindex?: boolean;
}

const DEFAULT_TITLE = 'Zevora Custom | Custom T-Shirts & Branded Apparel in Sri Lanka';
const DEFAULT_DESCRIPTION = "Sri Lanka's premier custom t-shirt and apparel manufacturer. Combed cotton t-shirts, corporate pique polos, sports jerseys, hoodies, and uniform printing with Italian inks & embroidery. Islandwide delivery.";
const DEFAULT_IMAGE = 'https://zevoracustom.lk/og-image.jpg';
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
  type = 'website',
  keywords,
  noindex = false
}: SeoProps) {
  const location = useLocation();
  const path = canonicalPath || location.pathname;
  const canonicalUrl = `${BASE_CANONICAL}${path === '/' ? '/' : path.replace(/\/$/, '')}`;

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
    } else {
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      setMetaTag('googlebot', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    }

    // 3. Canonical URL
    setCanonical(canonicalUrl);

    // 4. Open Graph
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:url', canonicalUrl, true);
    setMetaTag('og:image', image, true);
    setMetaTag('og:type', type, true);

    // 5. Twitter Card
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', image);
  }, [title, description, canonicalUrl, image, type, keywords, noindex]);

  return null;
}
