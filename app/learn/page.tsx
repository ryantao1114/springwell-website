import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "../components/icons";
import { BottomCTA, PageShell } from "../components/site-shell";
import styles from "./learn.module.css";

export const metadata: Metadata = {
  title: "Acupuncture Blog & Patient Guides",
  description:
    "Clear acupuncture guides and research insights for fertility and IVF, women’s health, pain, stress, sleep, and digestive concerns in Herndon, Virginia.",
  alternates: { canonical: "/blog" },
};

const research = [
  {
    topic: "Fertility & IVF",
    date: "October 15, 2026",
    title: "Adenomyosis, IVF & Acupuncture: Endometrial Thickness Is Not the Whole Story",
    summary: "New research is helping explain how adenomyosis may affect endometrial receptivity and implantation, and why lining thickness is only one part of the IVF picture.",
    href: "/blog/adenomyosis-ivf-acupuncture",
  },
  {
    topic: "Special News · Publication Milestone",
    date: "October 3, 2026",
    title: "Celebrating Renjinming Dai’s Publication in Medical Acupuncture",
    summary: "Our Herndon acupuncturist is first author of Toward Bioengineering-Informed Acupuncture. Join us in celebrating her contribution to the field.",
    href: "/blog/renjinming-dai-bioengineering-informed-acupuncture-publication",
  },
  {
    topic: "Fertility & IVF",
    date: "August 25, 2026",
    title: "Can Acupuncture Support Embryo Quality During IVF?",
    summary: "A close look at a 2026 systematic review examining embryo quality, fertilization, oocyte quality, treatment timing, and acupuncture dose.",
    href: "/blog/acupuncture-embryo-quality-ivf-meta-analysis-2026",
  },
  {
    topic: "Pain & Migraine",
    date: "August 25, 2026",
    title: "Can Acupuncture Reduce Migraine Days?",
    summary: "What a 2025 meta-analysis of 23 randomized trials found about migraine frequency, duration, pain intensity, and quality of life.",
    href: "/blog/acupuncture-migraine-meta-analysis-2025",
  },
  {
    topic: "Stress & Anxiety",
    date: "August 25, 2026",
    title: "Can Acupuncture Support Anxiety Symptoms?",
    summary: "A clear review of 20 randomized trials evaluating short-term anxiety outcomes and follow-up after acupuncture.",
    href: "/blog/acupuncture-anxiety-meta-analysis-2026",
  },
] as const;

const topics = [
  {
    number: "01",
    title: "Fertility & IVF",
    description: "Learn how acupuncture visits may be timed around fertility planning, IUI, ovarian stimulation, egg retrieval, embryo transfer, sleep, and stress.",
    guides: [
      { title: "Planning before treatment", copy: "Cycle patterns, ovulation timing, sleep, digestion, stress, and your fertility goals help shape the starting plan." },
      { title: "Care through IUI and IVF", copy: "Visit timing and treatment focus can change around stimulation, retrieval, recovery, and embryo transfer." },
    ],
    href: "/care/fertility-ivf-support",
  },
  {
    number: "02",
    title: "Women’s Health",
    description: "Explore individualized acupuncture care for menstrual symptoms, irregular cycles, PCOS-related concerns, and perimenopause.",
    guides: [
      { title: "Cycle-based care", copy: "Point selection can change with menstrual timing, pain, flow, sleep, digestion, energy, and other symptoms." },
      { title: "Perimenopause and changing symptoms", copy: "Care follows the concerns affecting daily life, including hot flashes, sleep disruption, headaches, mood, and energy." },
    ],
    href: "/care/womens-health",
  },
  {
    number: "03",
    title: "Pain & TMJ",
    description: "Understand how acupuncture may address pain sensitivity, muscle tension, jaw clenching, headaches, neck pain, back pain, and movement.",
    guides: [
      { title: "Pain and muscle tension", copy: "Treatment can combine local and distal points to address sensitivity, muscle guarding, movement, and recurring tension." },
      { title: "The jaw, head, and neck connection", copy: "TMJ tension, headaches, neck tightness, and shoulder tension are often considered together instead of as isolated areas." },
    ],
    href: "/care/pain-management",
  },
  {
    number: "04",
    title: "Stress & Sleep",
    description: "Learn how treatment can help the body slow down, release physical tension, support restful sleep, and recover more consistently.",
    guides: [
      { title: "Helping the body slow down", copy: "Acupuncture gives the nervous system a physical signal to settle, helping breathing deepen and tense muscles release." },
      { title: "Support between visits", copy: "Ear seeds provide gentle acupressure that can be activated during the day to reinforce a calmer, more consistent rhythm." },
    ],
    href: "/care/stress-sleep",
  },
  {
    number: "05",
    title: "Digestive Health",
    description: "Read about acupuncture for bloating, nausea, constipation, abdominal tension, appetite changes, and stress-sensitive digestion.",
    guides: [
      { title: "The stress–digestion connection", copy: "Because the digestive and nervous systems communicate closely, stress can quickly affect appetite, bloating, nausea, and bowel rhythm." },
      { title: "Following your digestive pattern", copy: "Treatment considers timing, food-related changes, abdominal tension, sleep, stress, and how symptoms respond between visits." },
    ],
    href: "/care/digestive-support",
  },
  {
    number: "06",
    title: "Your First Visit",
    description: "Know what to expect from the health history, Chinese medicine assessment, acupuncture treatment, and follow-up plan at SpringWell.",
    guides: [
      { title: "Consultation and assessment", copy: "Your first visit includes time to discuss your health history, current symptoms, goals, and relevant tongue and pulse findings." },
      { title: "Treatment and next steps", copy: "Fine needles are placed while you rest comfortably, followed by a clear plan for timing, frequency, and what to notice afterward." },
    ],
    href: "/new-patients",
  },
] as const;

const quickAnswers = [
  {
    question: "What does individualized acupuncture care mean?",
    answer: "Your point selection and treatment focus are based on your symptoms, health history, goals, and response to previous visits. The plan can change as your body, menstrual cycle, fertility timeline, pain pattern, sleep, or digestion changes.",
  },
  {
    question: "How can acupuncture fit into fertility and IVF care?",
    answer: "Visits can be thoughtfully timed around fertility planning, IUI, ovarian stimulation, egg retrieval, recovery, and embryo transfer. Treatment focus changes with the stage of care and how you are feeling that day.",
  },
  {
    question: "What concerns bring patients to SpringWell?",
    answer: "Patients commonly visit for women’s health and fertility care, headaches, TMJ and muscle tension, neck or back pain, stress, sleep disruption, fatigue, bloating, and other digestive concerns.",
  },
  {
    question: "Where is SpringWell Acupuncture located?",
    answer: "SpringWell Acupuncture is in Herndon, Virginia, and serves patients from Herndon, Reston, Sterling, Tysons, and communities throughout Northern Virginia.",
  },
] as const;

export default function LearnPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "SpringWell Acupuncture Blog",
    description: metadata.description,
    url: "https://springwellacu.com/blog",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: research.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: article.title,
        url: `https://springwellacu.com${article.href}`,
      })),
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: quickAnswers.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([collectionSchema, faqSchema]) }} />
      <header className={styles.hero}>
        <div className="container">
          <p className="eyebrow">SpringWell Blog</p>
          <h1>Clear answers about acupuncture and your care.</h1>
          <p className={styles.heroIntro}>Explore practical guidance on fertility and IVF, women’s health, pain, stress, sleep, and digestion—written to help you understand what acupuncture can do and what a personalized treatment plan may look like.</p>
          <nav className={styles.jumpNav} aria-label="Blog sections">
            <a href="#start-here">Start here</a>
            <a href="#research">Research &amp; evidence</a>
            <a href="#springwell-view">SpringWell View</a>
          </nav>
        </div>
      </header>

      <section className={styles.answersSection} id="start-here" aria-labelledby="start-here-title">
        <div className="container">
          <div className={styles.sectionHeading}><p className="eyebrow">Start here</p><h2 id="start-here-title">Common questions, direct answers.</h2></div>
          <div className={styles.answerGrid}>
            {quickAnswers.map((item, index) => <article className={styles.answerItem} key={item.question}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.question}</h3><p>{item.answer}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className={styles.researchSection} id="research" aria-labelledby="research-title">
        <div className="container">
          <div className={styles.sectionHeading}><p className="eyebrow" id="research-title">Research &amp; evidence</p></div>
          <div className={styles.researchList}>
            {research.map((article) => <article className={styles.researchRow} key={article.href}><div className={styles.researchMeta}><span>{article.topic}</span><time>{article.date}</time></div><div className={styles.researchCopy}><h3><Link href={article.href}>{article.title}</Link></h3><p>{article.summary}</p></div><Link className={styles.arrowLink} href={article.href} aria-label={`Read ${article.title}`}><ArrowIcon /></Link></article>)}
          </div>
        </div>
      </section>

      <section className={styles.topicsSection} id="springwell-view" aria-labelledby="springwell-view-title">
        <div className="container">
          <div className={styles.sectionHeading}><p className="eyebrow" id="springwell-view-title">SpringWell View</p></div>
          <div className={styles.viewList}>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Stress, anxiety &amp; sleep</span><time dateTime="2026-12-29">December 29, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-stress-and-sleep-herndon-va">Acupuncture for Stress and Sleep in Herndon, VA: Calm the Stress–Anxiety–Sleep Cycle</Link></h3><p>How acupuncture calms the stress–anxiety–sleep cycle, eases 3 AM waking, and helps evenings settle and nights stay whole.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-stress-and-sleep-herndon-va" aria-label="Read about acupuncture for stress and sleep in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Women&apos;s health &amp; endometriosis and pelvic pain</span><time dateTime="2026-12-27">December 27, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/endometriosis-acupuncture-herndon-va">Endometriosis Acupuncture in Herndon, VA: Support for Pelvic Pain, Painful Periods, and Fertility</Link></h3><p>Cycle-based care for painful periods and pelvic pain — and symptom-focused support alongside Mirena, hormonal treatment, and fertility plans.</p></div>
              <Link className={styles.arrowLink} href="/blog/endometriosis-acupuncture-herndon-va" aria-label="Read about endometriosis acupuncture in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Women&apos;s health &amp; PCOS and irregular cycles</span><time dateTime="2026-12-22">December 22, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-pcos-herndon-va">Acupuncture for PCOS in Herndon, VA: Support for Irregular Cycles and Hormonal Balance</Link></h3><p>How cycle-based acupuncture supports hormonal balance and helps irregular cycles settle into a steadier rhythm.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-pcos-herndon-va" aria-label="Read about acupuncture for PCOS in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Digestion &amp; IBS and bloating</span><time dateTime="2026-12-15">December 15, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-ibs-herndon-va">Acupuncture for IBS in Herndon, VA: Relief for Bloating and Irregular Digestion</Link></h3><p>How acupuncture calms the stress–gut response, eases bloating, and helps digestion settle into a steadier rhythm.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-ibs-herndon-va" aria-label="Read about acupuncture for IBS in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Pain &amp; myofascial pain and muscle tension</span><time dateTime="2026-12-08">December 8, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-myofascial-pain-herndon-va">Acupuncture for Myofascial Pain in Herndon, VA: Relief for Muscle Tension and Trigger Points</Link></h3><p>How acupuncture releases trigger points and taut muscle bands, eases referred pain, and restores freer movement.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-myofascial-pain-herndon-va" aria-label="Read about acupuncture for myofascial pain in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Pain &amp; chronic pain and mobility</span><time dateTime="2026-12-01">December 1, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-chronic-pain-herndon-va">Acupuncture for Chronic Pain in Herndon, VA: Relief That Helps You Move Freely Again</Link></h3><p>How acupuncture eases pain that lingers, calms overactive pain signaling, and restores freer, easier movement.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-chronic-pain-herndon-va" aria-label="Read about acupuncture for chronic pain in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Pain &amp; TMJ and jaw pain</span><time dateTime="2026-11-24">November 24, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-tmj-jaw-pain-herndon-va">Acupuncture for TMJ and Jaw Pain in Herndon, VA: Relief for Clenching, Clicking, and Tension</Link></h3><p>How acupuncture releases tight jaw muscles, calms the clenching pattern, and helps your jaw, neck, and head feel easy again.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-tmj-jaw-pain-herndon-va" aria-label="Read about acupuncture for TMJ and jaw pain in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Pain &amp; headache and migraine</span><time dateTime="2026-11-17">November 17, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-migraine-herndon-va">Acupuncture for Migraine in Herndon, VA: Relief for Headaches and Triggers</Link></h3><p>How acupuncture calms migraine patterns, eases the tension that travels with headaches, and helps you get ahead of your triggers.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-migraine-herndon-va" aria-label="Read about acupuncture for migraine in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Pain &amp; neck and shoulder</span><time dateTime="2026-11-10">November 10, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-neck-shoulder-pain-herndon-va">Acupuncture for Neck and Shoulder Pain in Herndon, VA: Relief for Stiffness, Tension, and Desk Strain</Link></h3><p>How acupuncture releases tight neck and shoulder muscles, eases the tension headaches that start there, and restores freer movement.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-neck-shoulder-pain-herndon-va" aria-label="Read about acupuncture for neck and shoulder pain in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Pain &amp; sciatica</span><time dateTime="2026-11-03">November 3, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-sciatica-herndon-va">Acupuncture for Sciatica in Herndon, VA: Relief for Low-Back and Leg Pain</Link></h3><p>How acupuncture calms shooting leg pain, releases guarded muscles, and restores freer movement.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-sciatica-herndon-va" aria-label="Read about acupuncture for sciatica in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Insurance update</span><time dateTime="2026-11-02">November 2, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/anthem-in-network-herndon-va">Now In-Network with Anthem at SpringWell Acupuncture in Herndon, VA</Link></h3><p>SpringWell is now in-network with Anthem, effective September 2, 2026. What that means for your coverage and how to use your benefits.</p></div>
              <Link className={styles.arrowLink} href="/blog/anthem-in-network-herndon-va" aria-label="Read about SpringWell in-network with Anthem"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Sleep &amp; insomnia</span><time dateTime="2026-10-23">October 23, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-for-insomnia-herndon-va">Acupuncture for Insomnia in Herndon, VA: Support for Deeper, Steadier Sleep</Link></h3><p>What the evidence says, the sleep patterns we see most often, what treatment looks like, and the daily habits that help acupuncture work better.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-for-insomnia-herndon-va" aria-label="Read about acupuncture for insomnia in Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>IVF &amp; IUI outcomes</span><time dateTime="2026-10-18">October 18, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/acupuncture-ivf-iui-success-rates-reston-herndon-va">Can Acupuncture Enhance IVF and IUI Success Rates in Reston &amp; Herndon, VA?</Link></h3><p>A balanced guide to the evidence, supportive mechanisms, when to start, transfer-day protocols, and what acupuncture can—and cannot—promise.</p></div>
              <Link className={styles.arrowLink} href="/blog/acupuncture-ivf-iui-success-rates-reston-herndon-va" aria-label="Read about acupuncture, IVF and IUI outcomes in Reston and Herndon"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>IVF &amp; IUI timing</span><time dateTime="2026-09-27">September 27, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/when-to-start-acupuncture-before-ivf-iui">When Should You Start Acupuncture Before IVF or IUI?</Link></h3><p>When to begin, why about three months can be useful, and how cycle-based care can fit around stimulation, retrieval, IUI, embryo transfer, and the two-week wait.</p></div>
              <Link className={styles.arrowLink} href="/blog/when-to-start-acupuncture-before-ivf-iui" aria-label="Read when to start acupuncture before IVF or IUI"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>Natural conception</span><time dateTime="2026-09-19">September 19, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/fertility-acupuncture-herndon-va-natural-conception">Preparing Your Body for Pregnancy: How Fertility Acupuncture in Herndon, VA Supports Natural Conception</Link></h3><p>A cycle-aware approach to preconception care, TCM gynecology, and individualized fertility support from Renjinming Dai, L.Ac.</p></div>
              <Link className={styles.arrowLink} href="/blog/fertility-acupuncture-herndon-va-natural-conception" aria-label="Read about fertility acupuncture and natural conception"><ArrowIcon /></Link>
            </div>
            <div className={styles.viewFeature}>
              <div className={styles.viewMeta}><span>First visit</span><time dateTime="2026-09-19">September 19, 2026</time></div>
              <div className={styles.viewCopy}><h3><Link href="/blog/first-fertility-acupuncture-visit-herndon-va">What to Expect at Your First Fertility Acupuncture Visit at SpringWell Acupuncture in Herndon, VA</Link></h3><p>From the first conversation and individualized assessment to the treatment itself, follow-up planning, and coordinating visits around an IUI or IVF timeline.</p></div>
              <Link className={styles.arrowLink} href="/blog/first-fertility-acupuncture-visit-herndon-va" aria-label="Read what to expect at your first fertility acupuncture visit"><ArrowIcon /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.localSection} aria-labelledby="local-title">
        <div className={`container ${styles.localGrid}`}>
          <div><p className="eyebrow">Acupuncture in Herndon, Virginia</p><h2 id="local-title">Turn what you learn into a plan that fits you.</h2></div>
          <div><p>SpringWell provides individualized acupuncture care for patients in Herndon, Reston, Sterling, Tysons, and across Northern Virginia.</p><div className={styles.localActions}><Link className="button button-primary" href="/book">Book an appointment <ArrowIcon /></Link><Link className="text-link" href="/contact">Ask a question <ArrowIcon /></Link></div></div>
        </div>
      </section>
      <BottomCTA />
    </PageShell>
  );
}
