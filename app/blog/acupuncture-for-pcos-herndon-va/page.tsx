import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "../../components/icons";
import { BottomCTA, PageShell } from "../../components/site-shell";
import { site } from "../../config/site";
import styles from "../research-blog.module.css";

const slug = "/blog/acupuncture-for-pcos-herndon-va";
const title = "Acupuncture for PCOS in Herndon, VA: Support for Irregular Cycles and Hormonal Balance";
const description = "Irregular or missing periods, unpredictable ovulation, and cycles that never quite settle. Learn how acupuncture in Herndon, VA supports hormonal balance, a steadier cycle rhythm, and whole-pattern care for PCOS.";

const faqs = [
  {
    question: "Can acupuncture help PCOS and irregular periods?",
    answer: "Yes. Acupuncture supports a more regular cycle rhythm by treating the whole hormonal pattern behind PCOS — cycle timing, stress, sleep, digestion, and energy together. Care at SpringWell is cycle-based and individualized, so treatment follows where you are in your cycle and how your pattern is changing.",
  },
  {
    question: "How does acupuncture support hormonal balance in PCOS?",
    answer: "Traditional Chinese medicine reads PCOS as a pattern, not a single symptom: how your cycle runs, how stress and sleep are doing, and how digestion and energy move through the month. Acupuncture works with that whole pattern, calming the stress response that disrupts cycles while supporting steadier ovulation and menstrual rhythm.",
  },
  {
    question: "How often should I come for PCOS acupuncture?",
    answer: "Care often begins with weekly visits, timed with your cycle where possible, then reassesses together. Many patients notice calmer stress, better sleep, and early cycle shifts first; a steadier, more predictable rhythm tends to build over a series of visits as each cycle gives the next one a better starting point.",
  },
  {
    question: "Does SpringWell combine herbal medicine with acupuncture for PCOS?",
    answer: "When it fits your pattern, yes. Chinese herbal medicine has a long history in women's health and cycle care, and a personalized herbal plan can complement acupuncture for irregular cycles and hormonal balance. Your visit covers your cycle history, symptoms, sleep, and overall pattern before any herbal recommendation is made.",
  },
  {
    question: "Where can I find acupuncture for PCOS near Herndon and Reston, Virginia?",
    answer: `SpringWell Acupuncture is located at ${site.address} and is open Tuesday, Thursday, Friday, and Sunday from 9:00 AM to 6:30 PM. The clinic serves patients from Herndon, Reston, Sterling, Ashburn, Vienna, Tysons, Fairfax, and nearby Northern Virginia communities.`,
  },
] as const;

export const metadata: Metadata = {
  title: `${title} | SpringWell`,
  description,
  keywords: [
    "acupuncture for PCOS Herndon",
    "acupuncture for PCOS Herndon VA",
    "acupuncture for irregular periods Herndon",
    "PCOS acupuncture Northern Virginia",
    "acupuncture for hormonal balance Reston",
    "acupuncture for irregular cycles Herndon",
  ],
  alternates: { canonical: slug },
  openGraph: {
    title: `${title} | SpringWell`,
    description,
    type: "article",
    url: slug,
    publishedTime: "2026-12-22",
    authors: ["Renjinming Dai, L.Ac."],
    images: [{ url: "/images/home-womens-health-hero-hd.webp", alt: "Women's health consultation supporting PCOS and irregular cycle care at SpringWell Acupuncture" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/home-womens-health-hero-hd.webp"] },
};

export default function AcupunctureForPcosArticle() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: title,
        description,
        image: new URL("/images/home-womens-health-hero-hd.webp", site.url).toString(),
        datePublished: "2026-12-22",
        dateModified: "2026-12-22",
        author: { "@type": "Person", name: "Renjinming Dai, L.Ac.", jobTitle: "Virginia Licensed Acupuncturist", url: new URL("/about", site.url).toString() },
        publisher: {
          "@type": "MedicalBusiness",
          name: site.name,
          url: site.url,
          telephone: site.phone,
          address: { "@type": "PostalAddress", streetAddress: site.streetAddress, addressLocality: site.addressLocality, addressRegion: site.addressRegion, postalCode: site.postalCode, addressCountry: "US" },
        },
        mainEntityOfPage: new URL(slug, site.url).toString(),
        about: ["PCOS", "Polycystic Ovary Syndrome", "Irregular Cycles", "Hormonal Balance", "Women's Health", "Acupuncture", "Herndon, Virginia"],
      },
      { "@type": "FAQPage", mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: new URL("/blog", site.url).toString() },
          { "@type": "ListItem", position: 3, name: "Acupuncture for PCOS in Herndon, VA", item: new URL(slug, site.url).toString() },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className={styles.article}>
        <header className={styles.articleHero}>
          <div className={"container " + styles.articleHeroGrid}>
            <div className={styles.articleHeroCopy}>
              <Link className={styles.backLink} href="/blog">← SpringWell Blog</Link>
              <p className="eyebrow">SpringWell View · Women&apos;s health &amp; PCOS and irregular cycles</p>
              <h1>{title}</h1>
              <p className={styles.articleDeck}>How cycle-based, individualized acupuncture — with herbal medicine when it fits your pattern — supports hormonal balance and helps irregular cycles settle into a steadier rhythm.</p>
              <div className={styles.articleByline}><span>By Renjinming Dai, L.Ac.</span><time dateTime="2026-12-22">December 22, 2026</time><span>7 min read</span></div>
            </div>
            <div className={styles.articleHeroImage}><Image src="/images/home-womens-health-hero-hd.webp" alt="Women's health consultation supporting PCOS and irregular cycle care at SpringWell Acupuncture" fill priority sizes="(max-width: 760px) 100vw, 42vw" /></div>
          </div>
        </header>

        <div className={"container " + styles.articleLayout}>
          <aside className={styles.articleAside}>
            <p className={styles.asideLabel}>In this article</p>
            <nav aria-label="Article sections">
              <a href="#how-it-helps">How does acupuncture help?</a>
              <a href="#patterns">Patterns we see</a>
              <a href="#treatment">What treatment looks like</a>
              <a href="#daily-life">Daily habits for cycle balance</a>
              <a href="#questions">Common questions</a>
            </nav>
          </aside>

          <div className={styles.articleBody}>
            <p className={styles.lead}>A period that arrives whenever it feels like it — or skips a month entirely. Ovulation you can never quite predict. Energy, skin, and mood that swing with a cycle you cannot read. That is the daily reality of PCOS for many women, and it is exactly the kind of whole-pattern picture acupuncture is built for, because treatment works with your cycle, stress, sleep, and energy together.</p>
            <p>PCOS is rarely just about the ovaries. Stress, sleep, blood sugar rhythm, digestion, and daily pace all move the hormonal pattern, which is why cycles can drift further during demanding seasons of life. At <strong>SpringWell Acupuncture in Herndon, VA</strong>, care addresses the whole pattern — cycle timing, stress, sleep, and energy — so your rhythm steadies instead of swinging from one extreme to the other.</p>
            <div className={styles.answerBlock}>
              <p className={styles.answerLabel}>Short answer</p>
              <p>Acupuncture for PCOS supports a more regular cycle rhythm, calmer stress and sleep, and steadier energy by treating your whole hormonal pattern, not just one symptom. At SpringWell Acupuncture in Herndon, VA, care is cycle-based and individualized, usually weekly at first, with herbal medicine considered when it fits your pattern.</p>
            </div>

            <section id="how-it-helps">
              <h2>How Does Acupuncture Help PCOS?</h2>
              <p>Acupuncture works on PCOS where it actually lives: in the rhythm of the whole system. Treatment calms the stress response that disrupts cycles while supporting the natural, phased movement of the menstrual cycle — so periods become more predictable, ovulation steadier, and the month easier to read.</p>
              <p>That layered, cycle-based approach is where acupuncture&apos;s strengths show:</p>
              <ul>
                <li><strong>Cycle rhythm steadies:</strong> treatment follows the phases of your cycle, supporting each stage so the next period arrives closer to when you expect it.</li>
                <li><strong>Stress stops running the cycle:</strong> as the nervous system settles, the hormonal pattern settles with it — and sleep, mood, and energy usually improve alongside.</li>
                <li><strong>Ovulation becomes more predictable:</strong> a steadier cycle means clearer signs to track, which matters whether you are planning pregnancy now or simply want your body to feel reliable again.</li>
                <li><strong>Herbal medicine adds depth:</strong> when it fits your pattern, a personalized Chinese herbal plan complements acupuncture — a pairing traditional medicine has used in women&apos;s health for centuries, with graduate training in TCM gynecology behind the plan.</li>
                <li><strong>Fertility goals get a foundation:</strong> for patients trying to conceive, steadier cycles are the groundwork. Our guide to <Link href="/blog/fertility-acupuncture-herndon-va-natural-conception">fertility acupuncture for natural conception</Link> shows how cycle-phased care supports that journey.</li>
                <li><strong>Gentle and restorative:</strong> quiet, unhurried sessions with no grogginess — many patients find the treatment hour itself deeply settling for a wired, stressed system.</li>
              </ul>
              <figure style={{ margin: "28px 0" }}>
                <Image src="/images/womens-health-cards/irregular-cycles-hd.webp" alt="Cycle calendar with marked days, illustrating tracking for irregular periods and PCOS care" width={1446} height={693} style={{ borderRadius: 10, maxWidth: "100%", height: "auto" }} />
                <figcaption style={{ marginTop: 10, color: "#68748a", fontSize: ".9rem" }}>Tracking cycle days, signs, sleep, and stress helps your pattern come into focus — and guides cycle-based treatment.</figcaption>
              </figure>
              <p>Learn more about <Link href="/care/fertility-ivf-support">fertility and women&apos;s health acupuncture at SpringWell</Link>.</p>
            </section>

            <section id="patterns">
              <h2>What PCOS and Irregular-Cycle Patterns Do We See?</h2>
              <p>Two patients can both say &ldquo;my cycle is all over the place&rdquo; and need quite different care. Common patterns include:</p>
              <table className={styles.timingTable}>
                <thead>
                  <tr><th>What you notice</th><th>What often drives it</th><th>What care focuses on</th></tr>
                </thead>
                <tbody>
                  <tr><td>Long cycles, skipped periods, and unpredictable ovulation</td><td>A cycle rhythm that stalls instead of moving through its phases</td><td>Supporting steady phase-to-phase movement so periods arrive more regularly</td></tr>
                  <tr><td>Cycles that drift further during stressful seasons, with poor sleep</td><td>A reactive stress response landing on the hormonal pattern</td><td>Calming the nervous system alongside the cycle, so stress stops setting the schedule</td></tr>
                  <tr><td>Weight and energy that feel hard to shift, with afternoon crashes</td><td>Sluggish metabolic rhythm paired with irregular meals and sleep</td><td>Steadying daily rhythm — meals, sleep, and energy — alongside cycle care</td></tr>
                  <tr><td>Acne, excess hair growth, and skin that flares with the cycle</td><td>Hormonal imbalance showing up on the surface</td><td>Treating the underlying pattern so skin and cycle settle together</td></tr>
                  <tr><td>Trying to conceive with cycles too irregular to time</td><td>Unpredictable ovulation on an unsettled cycle foundation</td><td>Building a steadier, more readable cycle as the groundwork for conception</td></tr>
                </tbody>
              </table>
              <p>Traditional Chinese medicine reads these patterns — together with your cycle history, basal signs, stress, sleep, digestion, and energy — to choose points, consider herbs, and build your plan. The details matter because the pattern, not just the label &ldquo;PCOS,&rdquo; guides treatment.</p>
              <blockquote>A steadier cycle is built phase by phase — treatment follows your rhythm and strengthens it as it goes.</blockquote>
            </section>

            <section id="treatment">
              <h2>What Treatment Looks Like at SpringWell</h2>
              <p>Your first visit begins with a conversation: how your cycles actually run, when periods come and how they feel, which signs you track, how stress, sleep, digestion, and energy are doing, and what a predictable cycle would change for you. Tongue and pulse assessment round out the picture, so treatment — points, and herbs when they fit — goes to your pattern, not a generic protocol. Sessions are quiet and unhurried, with time for a wired nervous system to genuinely settle.</p>
              <p>Most PCOS plans begin with <strong>weekly visits</strong>, timed with your cycle where possible, then reassess together. As cycles steady and signs become clearer, visits may space out too, and the plan keeps adjusting — points, herbs, and timing all follow how your rhythm is changing.</p>
              <p>SpringWell is open Tuesday, Thursday, Friday, and Sunday, 9:00 AM to 6:30 PM, so visits can be scheduled at a consistent time that fits work and family life.</p>
            </section>

            <section id="daily-life">
              <h2>Daily Habits That Support Cycle Balance</h2>
              <p>Acupuncture works best alongside a few steady daily habits. These are the foundations we discuss most often:</p>
              <ul>
                <li><strong>Track your cycle simply</strong> — period dates, signs, sleep, and stress in one place; a couple of months of notes often reveals your pattern clearly.</li>
                <li><strong>Eat regular, protein-anchored meals</strong> — a predictable meal rhythm steadies blood sugar and energy, both of which feed back into cycle balance.</li>
                <li><strong>Move daily, gently and consistently</strong> — regular walks and strength work support metabolic rhythm far better than occasional intense bursts.</li>
                <li><strong>Protect your sleep</strong> — a consistent bedtime helps the nervous system settle, and a settled system supports a steadier hormonal pattern.</li>
                <li><strong>Keep warm foods and drinks in the mix</strong> — warm, cooked meals are traditionally considered supportive for cycle health and digestion alike.</li>
                <li><strong>Build in real downshift time</strong> — stress management is cycle care; even a short daily pause helps the system stop bracing.</li>
              </ul>
              <p>These habits give treatment a better foundation to build on, and small steady changes usually beat strict, short-lived overhauls.</p>
            </section>

            <section id="questions">
              <h2>Common Questions About Acupuncture for PCOS</h2>
              {faqs.map((item) => <div key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}
              <p>SpringWell Acupuncture welcomes patients from Herndon, Reston, Sterling, Ashburn, Vienna, Tysons, Fairfax, and the broader Northern Virginia and DC metro area. The clinic is located at <a href={site.directionsUrl} target="_blank" rel="noreferrer">{site.address}</a>. Call {site.phone} to ask about care for PCOS and irregular cycles.</p>
              <div className={styles.articleCta}>
                <div><p className="eyebrow">PCOS and women&apos;s health care in Herndon</p><h2>Let your cycle settle into a steadier rhythm.</h2><p>Schedule an initial consultation to talk through your cycle pattern and what care may look like for you.</p></div>
                <a className="button button-primary" href={site.bookingUrl} target="_blank" rel="noreferrer">Book an initial appointment <ArrowIcon /></a>
              </div>
              <p><Link href="/care/fertility-ivf-support">Explore Fertility and Women&apos;s Health Acupuncture at SpringWell</Link></p>
            </section>
          </div>
        </div>
      </article>
      <BottomCTA />
    </PageShell>
  );
}
