import Head from 'next/head';

const SITE_NAME = 'Opti Realty';
const DEFAULT_TITLE = 'Opti Realty | Real Estate Investment with Cashback & Rental Returns';
const DEFAULT_DESC = 'Own more, pay less. Opti Realty offers a unique model with cashback and rental returns. Invest smarter in real estate.';
const DEFAULT_IMAGE = '/OG logo.png';
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://optirealty.com';

export default function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESC,
  keywords = 'Opti Realty, Opti, real estate, investment, cashback, rental returns, property, Hyderabad',
  urlPath = '/',
  image = DEFAULT_IMAGE,
  noIndex = false,
  jsonLd = null,
}) {
  const url = `${BASE_URL}${urlPath.startsWith('/') ? urlPath : `/${urlPath}`}`;
  const rawImageUrl = image?.startsWith('http') ? image : `${BASE_URL}${image}`;
  const imageUrl = encodeURI(rawImageUrl);
  const robots = noIndex ? 'noindex, nofollow' : 'index, follow';

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: BASE_URL,
    logo: imageUrl,
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content={robots} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={url} />

      {/* Icons/Favicons */}
      <link rel="icon" href="/OG logo.png" type="image/png" />
      <link rel="shortcut icon" href="/OG logo.png" type="image/png" />
      <link rel="apple-touch-icon" href="/OG logo.png" />
      <meta name="theme-color" content="#1a365d" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
    </Head>
  );
} 