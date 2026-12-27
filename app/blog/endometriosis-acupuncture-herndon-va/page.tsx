import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "../../components/icons";
import { BottomCTA, PageShell } from "../../components/site-shell";
import { site } from "../../config/site";
import styles from "../research-blog.module.css";

const slug = "/blog/endometriosis-acupuncture-herndon-va";
const title = "Endometriosis Acupuncture in Herndon, VA: Support for Pelvic Pain, Painful Periods, and Fertility";
const description = "Endometriosis can make periods, ovulation, and everyday life painful. Learn how acupuncture in Herndon, VA eases pelvic pain and cramping, supports comfortable cycles, and fits alongside Mirena, hormonal treatment, and fertility care.";

const faqs = [
  {
    question: "Can acupuncture cure endometriosis?",
    answer: "Acupuncture focuses on what matters most day to day: less pain, more comfortable periods, better cycle function, and stronger fertility support. Many patients notice meaningful relief in cramping and pelvic pain, and use acupuncture alongside their gynecologist's management plan.",
  },
  {
    question: "How soon will I notice a difference?",
    answer: "Pain relief can begin within the first few sessions, while cycle-level changes build over successive cycles. We track your pain scores, cycle length, and symptoms together so progress is visible.",
  },
  {
    question: "Can I do acupuncture while on hormonal medication or birth control?",
    answer: "Yes. Acupuncture works alongside hormonal therapy, pain medication, and post-surgical recovery plans. Bring your medication list to your first visit so your plan fits your current care.",
  },
  {
    question: "I'm preparing for IVF with endometriosis. When should I start?",
    answer: "Starting acupuncture in the cycles before stimulation gives the most benefit for blood flow, stress, and cycle regulation, and treatment continues through transfer. If your transfer is soon, it is still worth starting now.",
  },
  {
    question: "Does SpringWell Acupuncture take insurance?",
    answer: "Yes — SpringWell Acupuncture is in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. To verify your benefits, call 703-495-2857, or email a photo of the front and back of your insurance card and your driver's license to info@springwellacu.com. Your information is kept confidential and used only to verify your insurance.",
  },
] as const;

export const metadata: Metadata = {
  title: `${title} | SpringWell`,
  description,
  keywords: [
    "endometriosis acupuncture Herndon",
    "acupuncture for endometriosis Herndon VA",
    "acupuncture for pelvic pain Herndon",
    "acupuncture for painful periods Northern Virginia",
    "endometriosis acupuncture Reston",
    "acupuncture Mirena pelvic pain Herndon",
  ],
  alternates: { canonical: slug },
  openGraph: {
    title: `${title} | SpringWell`,
    description,
    type: "article",
    url: slug,
    publishedTime: "2026-12-27",
    authors: ["Renjinming Dai, L.Ac."],
    images: [{ url: "/images/home-womens-health-hero-hd.webp", alt: "Women's health consultation supporting endometriosis care at SpringWell Acupuncture" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/home-womens-health-hero-hd.webp"] },
};

export default function EndometriosisAcupunctureArticle() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: title,
        description,
        image: new URL("/images/home-womens-health-hero-hd.webp", site.url).toString(),
        datePublished: "2026-12-27",
        dateModified: "2026-12-27",
        author: { "@type": "Person", name: "Renjinming Dai, L.Ac.", jobTitle: "Virginia Licensed Acupuncturist", url: new URL("/about", site.url).toString() },
        publisher: {
          "@type": "MedicalBusiness",
          name: site.name,
          url: site.url,
          telephone: site.phone,
          address: { "@type": "PostalAddress", streetAddress: site.streetAddress, addressLocality: site.addressLocality, addressRegion: site.addressRegion, postalCode: site.postalCode, addressCountry: "US" },
        },
        mainEntityOfPage: new URL(slug, site.url).toString(),
        about: ["Endometriosis", "Pelvic Pain", "Painful Periods", "Fertility", "Women's Health", "Acupuncture", "Herndon, Virginia"],
      },
      { "@type": "FAQPage", mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: new URL("/blog", site.url).toString() },
          { "@type": "ListItem", position: 3, name: "Endometriosis Acupuncture in Herndon, VA", item: new URL(slug, site.url).toString() },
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
              <p className="eyebrow">SpringWell View · Women&apos;s health &amp; endometriosis and pelvic pain</p>
              <h1>{title}</h1>
              <p className={styles.articleDeck}>Cycle-based care for painful periods and pelvic pain — and symptom-focused support alongside Mirena, hormonal treatment, and fertility plans.</p>
              <div className={styles.articleByline}><span>By Renjinming Dai, L.Ac.</span><time dateTime="2026-12-27">December 27, 2026</time><span>6 min read</span></div>
            </div>
            <div className={styles.articleHeroImage}><Image src="/images/home-womens-health-hero-hd.webp" alt="Women's health consultation supporting endometriosis care at SpringWell Acupuncture" fill priority sizes="(max-width: 760px) 100vw, 42vw" /></div>
          </div>
        </header>

        <div className={"container " + styles.articleLayout}>
          <aside className={styles.articleAside}>
            <p className={styles.asideLabel}>In this article</p>
            <nav aria-label="Article sections">
              <a href="#what-it-is">What is endometriosis?</a>
              <a href="#how-it-helps">How acupuncture helps</a>
              <a href="#fertility">Endometriosis and fertility</a>
              <a href="#treatment">What treatment looks like</a>
              <a href="#questions">Common questions</a>
            </nav>
          </aside>

          <div className={styles.articleBody}>
            <div className={styles.answerBlock}>
              <p className={styles.answerLabel}>Short answer</p>
              <p>Endometriosis can make periods, ovulation, and everyday life painful, and it is one of the common reasons conception takes longer. At SpringWell Acupuncture in Herndon, VA, care for endometriosis focuses on easing pelvic pain and cramping, calming inflammation, supporting healthy blood flow to the pelvis, and helping your cycle become more comfortable and predictable — whether your goal is pain relief, fertility, or both.</p>
            </div>

            <section id="what-it-is">
              <h2>What Is Endometriosis, in Plain Terms?</h2>
              <p>Endometriosis happens when tissue similar to the lining of the uterus grows outside the uterus — on the ovaries, fallopian tubes, bladder, bowel, or pelvic lining. Each cycle, this tissue responds to hormonal changes, which can lead to inflammation, irritation, and scar tissue. Common symptoms include:</p>
              <ul>
                <li>Painful periods (dysmenorrhea) that interfere with work or daily life</li>
                <li>Pelvic pain between periods, or pain with ovulation</li>
                <li>Pain with intercourse</li>
                <li>Heavy or irregular bleeding, spotting before a period</li>
                <li>Bloating, digestive discomfort, or pain with bowel movements around your period</li>
                <li>Difficulty conceiving</li>
              </ul>
              <p>Many people live with these symptoms for years before receiving a diagnosis. If this pattern sounds familiar, you are not imagining it — and there are supportive options alongside your gynecologist&apos;s care.</p>
            </section>

            <section id="how-it-helps">
              <h2>How Does Acupuncture Help With Endometriosis?</h2>
              <p>Acupuncture works on several levels at once, which suits a condition that involves pain, inflammation, hormones, and stress together:</p>
              <ul>
                <li><strong>Pain relief:</strong> Acupuncture stimulates the release of endorphins and modulates pain signaling, helping reduce menstrual cramping and chronic pelvic pain.</li>
                <li><strong>Inflammation and circulation:</strong> Treatment supports healthy blood flow to the pelvis and helps calm the inflammatory environment that drives much of endometriosis pain.</li>
                <li><strong>Cycle regulation:</strong> By supporting balanced hormonal signaling, acupuncture helps cycles become more regular and periods less painful over time.</li>
                <li><strong>Stress and sleep:</strong> Living with chronic pain raises stress, which amplifies pain. Acupuncture helps the nervous system shift into a calmer, more restorative state.</li>
              </ul>
              <p>In Traditional Chinese Medicine, endometriosis patterns are often described as blood stasis with cold or qi stagnation in the lower abdomen — which is why warmth, movement, and blood-nourishing strategies feature in treatment plans. Care at SpringWell draws on graduate training in TCM gynecology, so your plan is built around your specific pattern, cycle, and goals.</p>
              <figure style={{ margin: "28px 0" }}>
                <Image src="/images/womens-health-cards/period-pms-hd.webp" alt="Resting with warmth during a painful period, illustrating endometriosis period care" width={1446} height={693} style={{ borderRadius: 10, maxWidth: "100%", height: "auto" }} />
                <figcaption style={{ marginTop: 10, color: "#68748a", fontSize: ".9rem" }}>Warmth, rest, and cycle-timed treatment help painful periods become more manageable.</figcaption>
              </figure>
            </section>

            <section id="fertility">
              <h2>Endometriosis and Fertility: How Acupuncture Fits In</h2>
              <p>Endometriosis can affect fertility through inflammation, adhesions, and its impact on egg quality and implantation. Acupuncture supports fertility care by improving pelvic blood flow, reducing stress hormones, and supporting a healthy uterine lining. Many patients combine acupuncture with trying to conceive naturally, IUI, or IVF — treatment is timed to your cycle and, during IVF, coordinated around stimulation and transfer.</p>
              <p>Learn more about <Link href="/care/fertility-ivf-support">fertility and women&apos;s health acupuncture at SpringWell</Link>, or read our guide to <Link href="/blog/fertility-acupuncture-herndon-va-natural-conception">fertility acupuncture for natural conception</Link>.</p>
            </section>

            <section id="treatment">
              <h2>What Does Treatment Look Like at SpringWell?</h2>
              <p>At SpringWell, our approach to endometriosis combines traditional Chinese medicine with contemporary clinical research. Treatment is personalized around your pain patterns, menstrual or hormonal status, and reproductive health goals.</p>

              <h3>If You Have a Menstrual Cycle</h3>
              <p>Treatment may be adapted to your menstrual cycle, particularly when pain intensifies before or during your period.</p>
              <p>Drawing on traditional Chinese medicine principles and clinical research, we adjust each session according to your cycle phase and symptoms, with a focus on:</p>
              <ul>
                <li><strong>Menstrual phase:</strong> easing cramps and pelvic discomfort.</li>
                <li><strong>Follicular phase:</strong> addressing fatigue and supporting recovery after menstruation.</li>
                <li><strong>Ovulatory phase:</strong> managing mid-cycle discomfort and supporting overall reproductive wellness.</li>
                <li><strong>Luteal phase:</strong> addressing premenstrual pain, bloating, and tension.</li>
              </ul>
              <p>We track your pain intensity, pain duration, bleeding patterns, and associated symptoms to assess your response and refine your treatment plan over time.</p>

              <h3>If You Are Using a Mirena IUD or Hormonal Treatment</h3>
              <p>Hormonal treatment may reduce menstrual bleeding and endometriosis-associated pain. However, some individuals continue to experience cyclical or persistent pelvic discomfort, even when their periods become lighter or stop altogether.</p>
              <p>At SpringWell, treatment is guided by your individual symptom patterns rather than menstrual bleeding alone. Acupuncture may complement your existing medical treatment by addressing:</p>
              <ul>
                <li>Persistent or breakthrough pelvic pain</li>
                <li>Lower abdominal discomfort and bloating</li>
                <li>Lower back and sacral discomfort</li>
                <li>Pelvic muscle tension</li>
                <li>Associated fatigue, stress, and sleep disturbances</li>
              </ul>
              <p>Our approach is designed to work alongside your ongoing gynecological care, with an emphasis on symptom management, physical comfort, and quality of life.</p>

              <h3>Your Personalized Treatment Plan</h3>
              <p>Your first visit includes a comprehensive review of your medical history, pain patterns, menstrual and hormonal treatment history, digestion, sleep, and fertility goals.</p>
              <p>Treatment typically begins with weekly acupuncture sessions, with additional sessions considered during periods of increased pain. Your treatment frequency is adjusted according to your symptoms and response to care.</p>
              <p>Chinese herbal medicine may also be incorporated when appropriate, following an individualized assessment of your medical history, current medications, and reproductive goals.</p>
              <p>Our goal is to provide evidence-informed, compassionate care that helps you manage endometriosis-associated symptoms and improve your everyday quality of life.</p>
            </section>

            <section id="questions">
              <h2>Frequently Asked Questions</h2>
              {faqs.map((item) => <div key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}
              <h2>Visit SpringWell Acupuncture in Herndon, VA</h2>
              <p>SpringWell Acupuncture is located at <a href={site.directionsUrl} target="_blank" rel="noreferrer">{site.address}</a>, serving patients from Herndon, Reston, Sterling, Ashburn, and across Northern Virginia. Appointments are available Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM, with online booking and a free 15-minute consultation if you would like to talk through your situation first.</p>
              <div className={styles.articleCta}>
                <div><p className="eyebrow">Endometriosis care in Herndon</p><h2>Start feeling more comfortable in your cycle.</h2><p>Schedule an initial consultation to talk through your pain pattern, cycle, and goals.</p></div>
                <a className="button button-primary" href={site.bookingUrl} target="_blank" rel="noreferrer">Book your visit <ArrowIcon /></a>
              </div>
              <p>Or call <strong>{site.phone}</strong> to ask about care for endometriosis and pelvic pain.</p>
            </section>
          </div>
        </div>
      </article>
      <BottomCTA />
    </PageShell>
  );
}
