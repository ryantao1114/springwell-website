import Link from "next/link";
import { BottomCTA, InteriorHero, PageShell } from "./site-shell";
import { site } from "../config/site";
import styles from "../fertility-city.module.css";

export type CityFaq = { question: string; answer: string };

const cityPages = [
  { city: "Herndon", slug: "/fertility-acupuncture-herndon-va", note: "Right here in Herndon, on Carlisle Drive off Elden Street, with Sunday appointments." },
  { city: "Reston", slug: "/fertility-acupuncture-reston-va", note: "About 10 minutes from Reston Town Center, with Sunday appointments." },
  { city: "Sterling", slug: "/fertility-acupuncture-sterling-va", note: "About 12–15 minutes from Cascades, Potomac Falls, and Sterling Park." },
  { city: "Ashburn", slug: "/fertility-acupuncture-ashburn-va", note: "About 15–20 minutes from Brambleton, Broadlands, and One Loudoun." },
] as const;

export function FertilityCityPage({
  city,
  slug,
  title,
  description,
  lead,
  image,
  faqs,
  children,
  closing,
}: {
  city: string;
  slug: string;
  title: string;
  description: string;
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
        about: ["Fertility acupuncture", "IVF support", "IUI support", `${city}, Virginia`],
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
          { "@type": "ListItem", position: 2, name: "Fertility & IVF Acupuncture", item: new URL("/care/fertility-ivf-support", site.url).toString() },
          { "@type": "ListItem", position: 3, name: `Fertility Acupuncture near ${city}, VA`, item: new URL(slug, site.url).toString() },
        ],
      },
    ],
  };

  const nearby = cityPages.filter((page) => page.slug !== slug);

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <InteriorHero
        eyebrow="Fertility · IUI · IVF support"
        title={`Fertility Acupuncture near ${city}, VA`}
        text={lead}
        image={image}
      />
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
              <h2>Fertility patients also visit us from</h2>
              <ul>
                {nearby.map((page) => (
                  <li key={page.slug}>
                    <Link href={page.slug}>Fertility acupuncture near {page.city}, VA</Link>
                  </li>
                ))}
                <li>
                  <Link href="/care/fertility-ivf-support">Fertility &amp; IVF acupuncture in Herndon, VA</Link>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>
      <BottomCTA />
    </PageShell>
  );
}

export function FertilityCityLinks() {
  return (
    <section className={`section-pad ${styles.cityLinksSection}`}>
      <div className="container">
        <div className="care-section-heading">
          <p className="eyebrow">Fertility acupuncture near you</p>
          <h2>Coming from a neighboring town?</h2>
          <p>Drive times, Metro options, and Sunday hours for patients traveling to our Herndon clinic.</p>
        </div>
        <div className={styles.cityLinksGrid}>
          {cityPages.map((page) => (
            <Link key={page.slug} href={page.slug}>
              Fertility acupuncture near {page.city}, VA
              <span>{page.note}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
