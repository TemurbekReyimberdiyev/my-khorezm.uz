import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '../../data/seo';

const LOCALE_MAP = {
  uz: 'uz_UZ',
  ru: 'ru_RU',
  en: 'en_US',
};

function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

export default function SeoHead({
  title,
  description,
  keywords,
  image = DEFAULT_OG_IMAGE,
  canonicalPath,
  type = 'website',
  noindex = false,
  breadcrumbs,
  schemaType = 'WebPage',
  structuredData,
}) {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  const resolvedPath = canonicalPath || (pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/');
  const canonicalUrl = `${SITE_URL}${resolvedPath === '/' ? '/' : resolvedPath}`;
  const fullTitle = title?.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const resolvedImage = toAbsoluteUrl(image);
  const ogLocale = LOCALE_MAP[language] || 'uz_UZ';

  const jsonLdGraph = [];

  if (breadcrumbs && breadcrumbs.length > 0) {
    jsonLdGraph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: item.url,
      })),
    });
  }

  if (structuredData) {
    jsonLdGraph.push(structuredData);
  } else if (title && description && !noindex) {
    jsonLdGraph.push({
      '@type': schemaType,
      name: fullTitle,
      description,
      url: canonicalUrl,
      inLanguage: language,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    });
  }

  return (
    <Helmet htmlAttributes={{ lang: language }}>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      {!noindex && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={ogLocale} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={resolvedImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={resolvedImage} />

      {jsonLdGraph.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': jsonLdGraph,
          })}
        </script>
      )}
    </Helmet>
  );
}
