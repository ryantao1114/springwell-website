import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "../components/icons";
import { ClinicMap } from "../components/clinic-map";
import { FertilityCityPage } from "../components/fertility-city-page";
import { site } from "../config/site";
import styles from "../fertility-city.module.css";

const slug = "/fertility-acupuncture-sterling-va";
const title = "Fertility Acupuncture near Sterling, VA | SpringWell Acupuncture";
const description =
  "Fertility acupuncture near Sterling, VA — IVF/IUI and natural conception support in Herndon. Sunday appointments, free 15-minute consultation. Book online.";
const image = "/images/fertility-journey-support.jpg";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: slug },
  openGraph: { title, description, url: slug, type: "website", images: [{ url: image, alt: "Fertility acupuncture near Sterling, VA at SpringWell Acupuncture in Herndon" }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const faqs = [
  {
    question: "How long is the drive from Sterling, honestly?",
    answer:
      "About 12–15 minutes for most patients — roughly 6–7 miles via VA-28 South and Waxpool Road. From Cascades and Potomac Falls it is often quicker than driving across Sterling during peak hours.",
  },
  {
    question: "My cycles are irregular and I have PCOS. Can acupuncture help me ovulate?",
    answer:
      "This is one of the areas where Chinese medicine shines. Treatment aims to restore regular ovulation, steady the cycle, and improve the hormonal environment — and we track your response cycle by cycle so you can see the changes in your own charts.",
  },
  {
    question: "We want to try naturally first. When should we add acupuncture?",
    answer:
      "Many couples start as soon as they begin trying, especially with irregular cycles; others come after several months without success. Either way, the earlier we can regulate the cycle and improve egg and sperm quality, the more each month works in your favor.",
  },
  {
    question: "Can I get a Sunday appointment?",
    answer:
      "Yes. We are open Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM, and Sunday is a regular clinic day — popular with Sterling parents who need weekend care.",
  },
  {
    question: "Does SpringWell Acupuncture take insurance?",
    answer:
      "Yes — we are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. To check your benefits, give us a call at 703-495-2857, or email a photo of the front and back of your insurance card along with your driver's license to info@springwellacu.com. Everything you send is kept confidential and used only to verify your insurance — we will verify your benefits and let you know what your plan covers.",
  },
];

export default function FertilityAcupunctureSterlingPage() {
  return (
    <FertilityCityPage
      city="Sterling"
      slug={slug}
      title={title}
      description={description}
      lead="Sterling is a community of growing families — from Cascades and Potomac Falls to Sterling Park and the neighborhoods along Route 7 — and for many couples here, growing that family takes longer than expected. SpringWell Acupuncture in Herndon offers fertility-focused acupuncture and Chinese herbal medicine about 12–15 minutes from Sterling, with care grounded in graduate training in TCM gynecology."
      image={image}
      faqs={faqs}
      closing={
        <>
          <h2>What to Expect</h2>
          <p>
            Expect a clinic that treats fertility as a whole-body, whole-cycle project — not a single procedure — about fifteen minutes from Sterling,
            with Sunday hours that fit family life and online booking that fits your calendar. You will leave your first visit with a clear plan for your
            cycle and a realistic picture of how acupuncture fits alongside whatever path you choose.
          </p>
          <p>
            SpringWell Acupuncture welcomes patients from Herndon, Reston, Sterling, Ashburn, Vienna, Tysons, and Fairfax. Wherever you are starting
            from, our <Link href="/care/fertility-ivf-support">fertility and IVF support page</Link> lays out the full approach.
          </p>
          <p>
            <strong>Ready to begin?</strong> Book your free 15-minute consultation or reserve your first visit through our online Square scheduling — we
            look forward to helping your Sterling family grow.
          </p>
          <p className={styles.ctaRow}>
            <a className="button button-primary" href={site.bookingUrl} target="_blank" rel="noreferrer">
              Book your visit <ArrowIcon />
            </a>
          </p>
        </>
      }
    >
      <p>
        Whether you are just starting to try, working on irregular cycles or PCOS, or coordinating treatment around IUI or IVF, this page explains how we
        help Sterling patients and how to reach us.
      </p>

      <h2>Getting Here from Sterling</h2>
      <p>
        Our clinic is at 463 Carlisle Dr, Suite B, in Herndon — roughly 6–7 miles from most of Sterling, about a 12–15 minute drive. From Cascades and
        Potomac Falls, take VA-28 South toward Dulles, then Waxpool Road east into Herndon; from Sterling Park and the Route 7 corridor, VA-28 South is
        again the simplest route, exiting toward Herndon and following Elden Street to Carlisle Drive. Traffic on VA-28 moves well outside the morning
        peak, and many Sterling patients find the drive shorter than crossing Sterling itself at rush hour.
      </p>
      <p>
        On Metro, the Silver Line&rsquo;s Innovation Center station area connects Sterling to Herndon station in a few stops, followed by a short
        rideshare to the clinic — a good option on days when you would rather not drive after an early monitoring appointment. Parking at the clinic is
        free, right at the door.
      </p>
      <p>
        Clinic hours are Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM. Sunday appointments are especially popular with Sterling families: one
        partner can come in while the other stays home with the kids, or you can both come together without arranging weekday childcare and time off.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/home-fertility-family.jpg" alt="Fertility acupuncture near Sterling, VA — growing your family with acupuncture support at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <ClinicMap city="Sterling" />
      <h2>How We Help Sterling Fertility Patients</h2>
      <p>
        A large share of our Sterling patients come to us before — or instead of — jumping straight to medicated cycles. Chinese medicine has a long,
        detailed framework for exactly the patterns that make conception difficult, and treatment is always adapted to your cycle phase and your
        diagnosis:
      </p>
      <ul>
        <li>
          <strong>Irregular cycles and PCOS.</strong> Long or unpredictable cycles, absent ovulation, and PCOS are among the most common reasons Sterling
          patients find us. Acupuncture and herbal formulas work to restore regular ovulation, improve insulin sensitivity and circulation, and rebuild a
          cycle you can actually plan around. Our article on <Link href="/blog/acupuncture-for-pcos-herndon-va">acupuncture for PCOS</Link> explains the
          approach.
        </li>
        <li>
          <strong>Natural conception support.</strong> If you have been trying for a while and everything &ldquo;looks normal,&rdquo; treatment focuses on
          the details Western testing often misses: luteal phase length, basal body temperature patterns, cervical mucus, uterine blood flow, and the
          stress load that quietly disrupts all of them. Start with our guide to{" "}
          <Link href="/blog/fertility-acupuncture-herndon-va-natural-conception">fertility acupuncture and natural conception</Link>.
        </li>
        <li>
          <strong>IUI and IVF coordination.</strong> When you do move to a medicated cycle, your plan shifts with it — supporting ovarian response and
          lining during stimulation, easing medication side effects, and calming the nervous system around retrieval and transfer. Sessions are timed to
          your clinic&rsquo;s calendar, not the other way around.
        </li>
        <li>
          <strong>Preparing the ground.</strong> Many couples use the months before a planned IVF cycle to improve egg and sperm quality, regulate
          cycles, and arrive at stimulation in the strongest position possible. Partners are welcome and encouraged to treat as well.
        </li>
      </ul>
      <p>
        The full picture of how acupuncture and herbs work across a cycle is on our main{" "}
        <Link href="/care/fertility-ivf-support">fertility and IVF support page</Link>.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/bringing-balance-back.webp" alt="Fertility acupuncture near Sterling, VA — restoring cycle balance at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <h2>How Fertility Care Works Here</h2>
      <p>
        Your first visit is a deep dive: cycle history, BBT charts if you keep them, labs, imaging, medications, and your goals and timeline. In TCM
        terms we are identifying your pattern — where circulation is sluggish, where hormones need support, where stress is interfering — and building a
        cycle-adapted plan from there. What we treat in the follicular phase differs from what we treat after ovulation, and herbal formulas are adjusted
        as your cycle responds.
      </p>
      <p>
        If you are working with a reproductive endocrinologist, bring your protocol and monitoring schedule; we coordinate session timing around retrieval
        and transfer dates and adjust as your clinic adjusts. If you are not there yet, we will help you understand your cycle well enough to know when —
        and whether — that step makes sense.
      </p>
      <p>
        We are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. New patients can begin with a free 15-minute consultation to
        talk through your history and questions, and all appointments are booked online through Square, so you can reserve a Sunday or weekday slot as
        soon as you know your schedule.
      </p>
    </FertilityCityPage>
  );
}
