import { notFound } from "next/navigation";
import HomeStructuredData from "@/components/HomeStructuredData";
import Main from "@/components/Main";
import {
  getHomeCanonicalPath,
  getHomeMetadata,
} from "@/lib/homeMetadata";
import {
  isSupportedLocale,
  localeConfig,
  supportedLocales,
} from "@/lib/homeLocales";

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();

  return getHomeMetadata(locale, getHomeCanonicalPath(locale));
}

export default async function LocalizedHomePage({ params }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const canonicalPath = getHomeCanonicalPath(locale);

  return (
    <>
      <HomeStructuredData locale={locale} pagePath={canonicalPath} />
      <main
        lang={localeConfig[locale].language}
        dir={locale === "sa" ? "rtl" : "ltr"}
      >
        <Main locale={locale} />
      </main>
    </>
  );
}
