import Link from "next/link";
import { BottomCTA, InteriorHero, PageShell } from "./site-shell";
import { site } from "../config/site";
import { relatedCityPages, type CityName, type CityTheme } from "./city-pages-data";
import styles from "../fertility-city.module.css";
import { InsuranceFloat } from "./insurance-float";

export type CityFaq = { question: string; answer: string };

export function CityLandingPage({
  theme,
  city,
  slug,
  title,
  description,
  eyebrow,
  heroTitle,
  about,
  breadcrumbParent,
  lead,
  image,
  faqs,
  children,
  closing,
}: {
  theme: CityTheme;
  city: CityName;
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  heroTitle: string;
  about: string[];
  breadcrumbParent: { name: string; path: string };
  lead: string;
  image: string;
  faqs: CityFaq[];
  children: React.ReactNode;
  closing: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        name: title,
        description,
        url: new URL(slug, site.url).toString(),
        about: [...about, `${city}, Virginia`],
        publisher: {
          "@type": "MedicalBusiness",
          name: site.name,
          url: site.url,
          telephone: site.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.streetAddress,
            addressLocality: site.addressLocality,
            addressRegion: site.addressRegion,
            postalCode: site.postalCode,
            addressCountry: "US",
          },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: breadcrumbParent.name, item: new URL(breadcrumbParent.path, site.url).toString() },
          { "@type": "ListItem", position: 3, name: heroTitle, item: new URL(slug, site.url).toString() },
        ],
      },
    ],
  };

  const { sameTheme, sameCity } = relatedCityPages(theme, city, slug);

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <InteriorHero eyebrow={eyebrow} title={heroTitle} text={lead} image={image} />
      <section className="section-pad">
        <div className="container">
          <article className={styles.article}>{children}</article>
        </div>
      </section>
      <section className={`section-pad ${styles.faqSection}`}>
        <div className="container">
          <div className={styles.faqWrap}>
            <p className="eyebrow">Common questions</p>
            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              {faqs.map((item, index) => (
                <details key={item.question} open={index === 0}>
                  <summary>
                    <span>{item.question}</span>
                    <i aria-hidden="true">+</i>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <article className={styles.article}>
            {closing}
            <div className={styles.nearbyLinks}>
              <h2>Patients also visit us from</h2>
              <ul>
                {sameTheme.map((page) => (
                  <li key={page.slug}>
                    <Link href={page.slug}>{page.label}</Link>
                  </li>
                ))}
              </ul>
              <h2>More care for {city} patients</h2>
              <ul>
                {sameCity.map((page) => (
                  <li key={page.slug}>
                    <Link href={page.slug}>{page.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>
      <InsuranceFloat city={city} />
      <BottomCTA />
    </PageShell>
  );
}
