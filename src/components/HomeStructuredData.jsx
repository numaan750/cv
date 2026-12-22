import { APP_STORE_URL } from "@/lib/links";
import { getHomeContent, localeConfig } from "@/lib/homeLocales";
import { getSiteUrl } from "@/lib/siteUrl";

export default function HomeStructuredData({ locale = "us", pagePath = "/" }) {
  const content = getHomeContent(locale);
  const localeDetails = localeConfig[locale];
  const language = localeDetails.language;
  const siteUrl = getSiteUrl();
  const pageUrl = new URL(pagePath, siteUrl).toString();
  const featuredReview = content.testimonials.items[0];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: content.metadata.title,
        description: content.metadata.description,
        inLanguage: language,
        audience: {
          "@type": "PeopleAudience",
          geographicArea: {
            "@type": "Country",
            name: localeDetails.countryName,
            identifier: localeDetails.countryCode,
          },
        },
        mainEntity: {
          "@id": `${pageUrl}#software-application`,
        },
        hasPart: [
          { "@id": `${pageUrl}#faq` },
          { "@id": `${pageUrl}#how-it-works` },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#software-application`,
        name: "Resume Builder",
        url: pageUrl,
        inLanguage: language,
        description: content.about.body,
        applicationCategory: "BusinessApplication",
        operatingSystem: "iOS",
        downloadUrl: APP_STORE_URL,
        image: new URL("/opengraph-image", siteUrl).toString(),
        offers: {
          "@type": "Offer",
          price: 0,
          url: APP_STORE_URL,
        },
        review: {
          "@type": "Review",
          author: {
            "@type": "Person",
            name: featuredReview.name,
          },
          reviewBody: featuredReview.text,
          reviewRating: {
            "@type": "Rating",
            ratingValue: featuredReview.rating,
            bestRating: 5,
            worstRating: 1,
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: language,
        mainEntity: content.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#how-it-works`,
        inLanguage: language,
        name: `${content.howItWorks.headingBefore} ${content.howItWorks.headingHighlight}`,
        description: content.howItWorks.intro,
        step: content.howItWorks.steps.map((item) => ({
          "@type": "HowToStep",
          position: item.id,
          name: item.title,
          text: item.text,
          image: new URL(item.image, siteUrl).toString(),
          url: `${pageUrl}#how-it-works-step-${item.id}`,
        })),
      },
    ],
  };

  return (
    <script
      id="home-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
