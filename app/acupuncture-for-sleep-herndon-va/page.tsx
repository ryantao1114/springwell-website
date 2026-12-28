import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "../components/icons";
import { ClinicMap } from "../components/clinic-map";
import { CityLandingPage } from "../components/city-landing-page";
import { site } from "../config/site";
import styles from "../fertility-city.module.css";

const slug = "/acupuncture-for-sleep-herndon-va";
const title = "Acupuncture for Sleep in Herndon, VA | SpringWell Acupuncture";
const description =
  "Acupuncture for sleep and insomnia in Herndon, VA at SpringWell in Herndon — night waking, stress and hormonal sleep support, Sunday appointments, free 15-minute consultation.";
const image = "/images/home-stress-sleep.webp";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: slug },
  openGraph: { title, description, url: slug, type: "website", images: [{ url: image, alt: "Acupuncture for Sleep in Herndon, VA at SpringWell Acupuncture in Herndon" }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const faqs = [
  {
    question: "Where in Herndon are you located?",
    answer:
      "463 Carlisle Dr, Suite B, just off Elden Street near downtown Herndon. Parking is free and right outside the door. If you take Metro, Herndon station on the Silver Line is a short drive or rideshare away.",
  },
  {
    question: "Can acupuncture really help with insomnia?",
    answer:
      "Yes — acupuncture helps regulate the nervous system and the stress response that keep many people wired at night. Patients commonly report falling asleep faster, waking less often, and feeling more restored in the morning. Our guide to acupuncture for insomnia explains the patterns we treat and what a course of care looks like.",
  },
  {
    question: "Can I come on a Sunday?",
    answer:
      "Yes — Sunday is one of our regular clinic days (9:00 AM–6:30 PM, along with Tuesday, Thursday, and Friday). Herndon patients often use Sunday appointments to come in without rearranging a workday — and to start the week feeling ahead of things instead of behind.",
  },
  {
    question: "What does a first sleep visit look like?",
    answer:
      "We map your sleep pattern in detail: when you fall asleep, when you wake, what your mind does at 3 AM, and how stress, hormones, pain, or digestion factor in. Treatment begins the same day, and you will leave with a plan — including simple evening-routine adjustments matched to your pattern.",
  },
  {
    question: "Does SpringWell Acupuncture take insurance?",
    answer:
      "Yes — we are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. To check your benefits, give us a call at 703-495-2857, or email a photo of the front and back of your insurance card along with your driver's license to info@springwellacu.com. Everything you send is kept confidential and used only to verify your insurance — we will verify your benefits and let you know what your plan covers.",
  },
];

export default function AcupunctureForSleepHerndonVaPage() {
  return (
    <CityLandingPage
      theme="sleep"
      city="Herndon"
      slug={slug}
      title={title}
      description={description}
      eyebrow="Sleep · Stress · Nervous system"
      heroTitle="Acupuncture for Sleep in Herndon, VA"
      about={["Acupuncture for sleep", "Insomnia", "Stress and anxiety", "Night waking"]}
      breadcrumbParent={{ name: "Stress & Sleep Acupuncture", path: "/care/stress-sleep" }}
      lead="If you are lying awake in Herndon — mind racing at midnight, eyes open at 3 AM, mornings that never feel rested — SpringWell Acupuncture in Herndon offers drug-free, pattern-based sleep care five to ten minutes away, with Sunday appointments and online booking."
      image={image}
      faqs={faqs}
      closing={
        <>
          <h2>What to Expect</h2>
          <p>
            Expect a calm, unhurried clinic five to ten minutes from Herndon, a plan built around your actual sleep pattern, and treatment that leaves you
            deeply relaxed. Sessions are booked online through Square, so a Sunday reset or a weekday wind-down is a few taps away — no phone tag
            required.
          </p>
          <p>
            SpringWell Acupuncture serves patients from Herndon, Reston, Sterling, Ashburn, Vienna, Tysons, and Fairfax. If you&rsquo;re coming from a neighboring town, our 
            <Link href="/care/stress-sleep">stress and sleep page</Link> is the best place to start, and the same Sunday hours and online booking
            apply wherever you&rsquo;re driving from.
          </p>
          <p>
            <strong>Ready to talk?</strong> Book a free 15-minute consultation or reserve your first visit through our online Square scheduling —
            we would be glad to help Herndon nights feel restful again.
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
        Good sleep is not a luxury; it is where pain calms down, hormones rebalance, and the next day becomes manageable. When sleep breaks —
        trouble falling asleep, waking at 3 AM, or eight hours that never feel like rest — acupuncture offers a drug-free way to retrain the
        pattern. With the clinic right here in Herndon, an evening wind-down visit or a Sunday reset is a five-to-ten-minute drive — close enough that better sleep does not require a major production.
      </p>

      <h2>Getting Here from Herndon</h2>
      <p>SpringWell Acupuncture is located at 463 Carlisle Dr, Suite B, in the office park off Elden Street, minutes from downtown Herndon and the W&amp;OD Trail. From Franklin Farm, Fox Mill, the Elden Street corridor, and the neighborhoods around Herndon High School, the drive is five to ten minutes, and parking at the clinic is free and right outside the door.</p>
      <p>Prefer Metro? Herndon station on the Silver Line is a short drive or rideshare from the clinic, and the Fairfax Connector runs along Elden Street. Either way, the trip is short enough that a visit fits into an ordinary weekday — before work, on a lunch break, or on a quiet Sunday.</p>
      <p>
        We see patients Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM. Herndon patients often use Sunday appointments to come in without rearranging a workday — and to start the week feeling ahead of things instead of behind.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/stress-sleep-cards/insomnia-hd.webp" alt="Acupuncture for sleep in Herndon, VA — restful sleep after acupuncture at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <ClinicMap city="Herndon" />
      <h2>Sleep Patterns We Treat for Herndon Patients</h2>
      <p>
        In Chinese medicine, sleep reflects how well the body downshifts at night — circulation, temperature, digestion, and the mind all settling
        together. Treatment is matched to the way your sleep actually breaks:
      </p>
      <ul>
        <li>
          <strong>Falling asleep.</strong> When the mind replays the day the moment the lights go out, acupuncture helps shift the nervous system out of alert mode — easing the muscle tension, racing thoughts, and restlessness that keep sleep at arm&rsquo;s length.
        </li>
        <li>
          <strong>Waking in the night.</strong> Waking at 2 or 3 AM and lying there doing math about the alarm clock is one of the most common patterns we treat. Care focuses on the stress hormones, temperature regulation, and tension that fragment the second half of the night.
        </li>
        <li>
          <strong>Stress, anxiety, and sleep.</strong> Stress and poor sleep feed each other. Acupuncture is deeply regulating for the nervous system: most patients notice they feel steadier during the day and sleep more deeply at night, which makes both sides of the cycle easier.
        </li>
        <li>
          <strong>Hormonal sleep disruption.</strong> Cycle shifts, perimenopause, and postpartum changes often show up first as broken sleep — night sweats, early waking, vivid dreams. With graduate training in TCM gynecology, we treat the hormonal pattern and the sleep pattern together.
        </li>
        <li>
          <strong>Sleep alongside pain or digestion.</strong> A sore back, jaw clenching, reflux, or bloating can each be the thing that wakes you. Because we treat pain and digestive concerns under the same roof, your sleep plan can address what is actually interrupting your nights.
        </li>
      </ul>
      <p>
        Our guide to <Link href="/blog/acupuncture-for-insomnia-herndon-va">acupuncture for insomnia</Link> walks through these patterns in depth,
        and the <Link href="/care/stress-sleep">stress and sleep page</Link> covers how care is structured.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/first-session-rest.webp" alt="Acupuncture for sleep in Herndon, VA — resting during an acupuncture session at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <h2>How Sleep Care Works Here</h2>
      <p>
        Your first visit starts with a detailed sleep history — bedtime, wake times, dreams, temperature, and what your days demand of you — then
        treatment the same day. Many patients feel noticeably drowsy and calm on the table; that downshift is exactly the state we are teaching the
        body to find again at night. Chinese herbal medicine can support the pattern between visits when appropriate.
      </p>
      <p>
        We are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue, and every new patient can start with a free 15-minute
        consultation to talk through your sleep before committing to a full visit. Book online through Square and choose the slot — weekday or
        Sunday — that your week can actually keep.
      </p>
    </CityLandingPage>
  );
}
