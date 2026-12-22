import {
  getHomeContent,
  languageAlternates,
  localeConfig,
} from "@/lib/homeLocales";

export function getHomeCanonicalPath(locale) {
  return localeConfig[locale].path;
}

export function getHomeMetadata(locale = "us", canonicalPath = "/") {
  const content = getHomeContent(locale);
  const localeDetails = localeConfig[locale];
  const title = content.metadata.title;
  const description = content.metadata.description;
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: content.metadata.imageAlt,
  };

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: languageAlternates,
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: "Resume Builder",
      locale: localeDetails.ogLocale,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
