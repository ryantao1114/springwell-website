import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "../components/icons";
import { ClinicMap } from "../components/clinic-map";
import { FertilityCityPage } from "../components/fertility-city-page";
import { site } from "../config/site";
import styles from "../fertility-city.module.css";

const slug = "/fertility-acupuncture-ashburn-va";
const title = "Fertility Acupuncture near Ashburn, VA | SpringWell Acupuncture";
const description =
  "Fertility acupuncture near Ashburn, VA with IVF/IUI cycle-adapted support in Herndon. Sunday appointments, free 15-minute consultation — book online.";
const image = "/images/fertility-support.webp";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: slug },
  openGraph: { title, description, url: slug, type: "website", images: [{ url: image, alt: "Fertility acupuncture near Ashburn, VA at SpringWell Acupuncture in Herndon" }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const faqs = [
  {
    question: "Is the drive from Ashburn worth it for acupuncture?",
    answer:
      "Our Ashburn patients think so — most come for the fertility specialization, the cycle-by-cycle treatment planning, and Sunday hours they can't find closer to home. At 15–20 minutes, it is comparable to the drive many already make for monitoring.",
  },
  {
    question: "Can you schedule around my embryo transfer date?",
    answer:
      "Yes — that is exactly how we plan. Share your transfer date when you book, and we will time sessions around it, including Sunday appointments if your transfer falls near a weekend.",
  },
  {
    question: "What if my IVF protocol changes at the last minute?",
    answer:
      "It happens often, and your plan flexes with it. Because booking is online through Square, you can move sessions as your clinic moves dates, and your treatment focus adjusts to the new timeline.",
  },
  {
    question: "Do you offer weekend appointments?",
    answer:
      "Sunday is a full clinic day for us (9:00 AM–6:30 PM, along with Tuesday, Thursday, and Friday). For Ashburn couples, Sunday visits mean both partners can come without weekday time off.",
  },
  {
    question: "Does SpringWell Acupuncture take insurance?",
    answer:
      "Yes — we are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. To check your benefits, give us a call at 703-495-2857, or email a photo of the front and back of your insurance card along with your driver's license to info@springwellacu.com. Everything you send is kept confidential and used only to verify your insurance — we will verify your benefits and let you know what your plan covers.",
  },
];

export default function FertilityAcupunctureAshburnPage() {
  return (
    <FertilityCityPage
      city="Ashburn"
      slug={slug}
      title={title}
      description={description}
      lead="Ashburn couples tell us the same thing again and again: everything about fertility treatment already involves a drive — to monitoring, to the lab, to the clinic — so the acupuncture they choose has to be worth the trip. SpringWell Acupuncture in Herndon is about 15–20 minutes from Ashburn, and patients make that drive for fertility care grounded in graduate training in TCM gynecology, treatment that adapts to each phase of your cycle, and Sunday appointments that don't require taking a weekday off."
      image={image}
      faqs={faqs}
      closing={
        <>
          <h2>What to Expect</h2>
          <p>
            Expect fertility care that respects both your cycle and your calendar: a clear plan mapped to your clinic&rsquo;s dates, treatment that
            changes as your cycle changes, and a Sunday option that makes the Ashburn drive feel easy. You will always know why we are treating what we
            are treating, and what the next step is.
          </p>
          <p>
            SpringWell Acupuncture serves Herndon, Reston, Sterling, Ashburn, Vienna, Tysons, and Fairfax. Start with our{" "}
            <Link href="/care/fertility-ivf-support">fertility and IVF support page</Link> for the full picture of care.
          </p>
          <p>
            <strong>Ready to talk it through?</strong> Book a free 15-minute consultation or reserve your first visit through our online Square scheduling
            — we would be honored to support your path from Ashburn to parenthood.
          </p>
          <p className={styles.ctaRow}>
            <a className="button button-primary" href={site.bookingUrl} target="_blank" rel="noreferrer">
              Book your visit <ArrowIcon />
            </a>
          </p>
        </>
      }
    >
      <p>This page covers how we support Ashburn patients through natural conception, IUI, and IVF — and how to get here.</p>

      <h2>Getting Here from Ashburn</h2>
      <p>
        We are located at 463 Carlisle Dr, Suite B, in Herndon — roughly 9–10 miles from most Ashburn neighborhoods, about a 15–20 minute drive. From
        Brambleton, Broadlands, and One Loudoun, the fastest route is usually VA-267 East (the Dulles Greenway) toward Herndon, exiting to Elden Street
        and Carlisle Drive. From Ashburn Village and the Waxpool Road corridor, Waxpool Road east into Herndon is a straightforward alternative that
        avoids tolls. Either way, it is a simple, mostly-highway drive, and parking at the clinic is free and steps from the door.
      </p>
      <p>
        Prefer not to drive? Ashburn station — the Silver Line terminus — connects you directly to Herndon station, and from there it&rsquo;s a short
        rideshare to the clinic. Many patients use Metro on transfer-week days, when they would rather ride than sit in traffic thinking.
      </p>
      <p>
        Our hours are Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM. For Ashburn patients, Sunday appointments change the math: one relaxed
        weekend drive instead of squeezing a weekday trip between work in the Dulles corridor and an early monitoring appointment.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/fertility-journey-support.jpg" alt="Fertility acupuncture near Ashburn, VA — support through IVF and IUI cycles at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <ClinicMap city="Ashburn" />
      <h2>How We Help Ashburn Fertility Patients</h2>
      <p>
        Fertility care here is cycle-adapted, which means your treatment is rebuilt around where you are — in your natural cycle, in a stimulation
        protocol, or in the wait after transfer:
      </p>
      <ul>
        <li>
          <strong>IVF support, timed to your protocol.</strong> During stimulation we focus on ovarian blood flow, lining development, and softening the
          side effects of fertility medications. Around retrieval, treatment supports recovery; around transfer, it centers on calm, circulation to the
          uterus, and rest. If your clinic changes your medication plan mid-cycle, your acupuncture plan changes with it. Our guide on{" "}
          <Link href="/blog/when-to-start-acupuncture-before-ivf-iui">when to start acupuncture before IVF or IUI</Link> explains the timing.
        </li>
        <li>
          <strong>IUI and medicated cycles.</strong> For IUI, sessions are scheduled around insemination and the luteal phase that follows, supporting
          ovulation quality, lining, and implantation conditions.
        </li>
        <li>
          <strong>Natural conception and cycle health.</strong> Plenty of Ashburn patients come to regulate cycles, address PCOS or endometriosis-related
          pain, lengthen a short luteal phase, or prepare their bodies before a planned IVF cycle. Chinese herbal medicine, prescribed and adjusted as
          your cycle responds, is a core part of this work.
        </li>
        <li>
          <strong>Stress and sleep.</strong> The two-week wait, the beta hCG countdown, the quiet stress of trying while everyone around you seems to be
          announcing pregnancies — acupuncture&rsquo;s effect on the nervous system is often what patients say they feel first: deeper sleep, a steadier
          mood, and a body that feels less braced.
        </li>
      </ul>
      <p>
        The complete approach — acupuncture, herbs, and how they fit each cycle phase — is detailed on our main{" "}
        <Link href="/care/fertility-ivf-support">fertility and IVF support page</Link>.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/fertility-support.webp" alt="Fertility acupuncture near Ashburn, VA — fertility-focused acupuncture care at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <h2>How Fertility Care Works Here</h2>
      <p>
        Your first visit covers your full picture: cycle history, labs and imaging, current medications, previous IUI or IVF rounds, and your
        clinic&rsquo;s plan and dates. From there, we map your sessions to your calendar — monitoring days, trigger, retrieval, transfer — so you are
        never guessing when to come in. Bring your protocol sheet; coordinating with your reproductive endocrinologist&rsquo;s timeline is a normal part
        of how we work, and nothing in your acupuncture or herbal plan interferes with your medical treatment.
      </p>
      <p>
        New to acupuncture entirely? Our walkthrough of{" "}
        <Link href="/blog/first-fertility-acupuncture-visit-herndon-va">your first fertility acupuncture visit</Link> describes the session step by step,
        so there are no surprises after the drive over.
      </p>
      <p>
        We are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. Every new patient can start with a free 15-minute consultation
        — by phone or in person — to talk through your situation before making the trip for a full visit. All booking is online through Square, so when
        your clinic gives you a transfer date, you can reserve your sessions around it immediately.
      </p>
    </FertilityCityPage>
  );
}
