import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "../components/icons";
import { ClinicMap } from "../components/clinic-map";
import { FertilityCityPage } from "../components/fertility-city-page";
import { site } from "../config/site";
import styles from "../fertility-city.module.css";

const slug = "/fertility-acupuncture-herndon-va";
const title = "Fertility Acupuncture in Herndon, VA | SpringWell Acupuncture";
const description =
  "Fertility acupuncture in Herndon, VA with IVF/IUI cycle support at SpringWell on Carlisle Drive — Sunday appointments, free 15-minute consultation, book online.";
const image = "/images/home-fertility-family.jpg";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: slug },
  openGraph: { title, description, url: slug, type: "website", images: [{ url: image, alt: "Fertility acupuncture in Herndon, VA at SpringWell Acupuncture" }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const faqs = [
  {
    question: "Where in Herndon are you located?",
    answer:
      "463 Carlisle Dr, Suite B, just off Elden Street near downtown Herndon. Parking is free and right outside the door. If you take Metro, Herndon station on the Silver Line is a short drive or rideshare away.",
  },
  {
    question: "I'm in the middle of an IVF cycle. Is it too late to start?",
    answer:
      "Not at all. Patients start at every stage — before stimulation, during monitoring, and around transfer. The treatment simply adapts to where you are in the cycle. If your transfer date is already set, tell us when you book so we can schedule around it.",
  },
  {
    question: "Can I come on a Sunday?",
    answer:
      "Yes — Sunday is one of our regular clinic days (9:00 AM–6:30 PM, along with Tuesday, Thursday, and Friday). Herndon couples often use Sunday appointments so both partners can come without taking time off work.",
  },
  {
    question: "Do you work with my fertility clinic?",
    answer:
      "We coordinate around your clinic's timeline and medication schedule, and we are happy to review your labs and protocol with you. Acupuncture supports your medical treatment; it never replaces or interferes with it.",
  },
  {
    question: "Does SpringWell Acupuncture take insurance?",
    answer:
      "Yes — we are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. To check your benefits, give us a call at 703-495-2857, or email a photo of the front and back of your insurance card along with your driver's license to info@springwellacu.com. Everything you send is kept confidential and used only to verify your insurance — we will verify your benefits and let you know what your plan covers.",
  },
];

export default function FertilityAcupunctureHerndonPage() {
  return (
    <FertilityCityPage
      city="Herndon"
      slug={slug}
      title={title}
      description={description}
      lead="SpringWell Acupuncture is right here in Herndon, on Carlisle Drive just off Elden Street. If you are trying to conceive — naturally, with IUI, or through IVF — you can get fertility-focused acupuncture and Chinese herbal medicine minutes from home, with graduate training in TCM gynecology behind every treatment plan."
      image={image}
      faqs={faqs}
      closing={
        <>
          <h2>What to Expect</h2>
          <p>
            Expect a calm, unhurried clinic in your own neighborhood, a treatment plan that follows your cycle rather than a template, and honest
            conversation about where acupuncture fits into your path to pregnancy. Sessions are booked online through Square, so you can grab a Sunday
            slot or a weekday appointment the moment your clinic gives you dates — no phone tag required.
          </p>
          <p>
            SpringWell Acupuncture serves patients from Herndon, Reston, Sterling, Ashburn, Vienna, Tysons, and Fairfax. If you&rsquo;re coming from a
            neighboring town, our <Link href="/care/fertility-ivf-support">fertility and IVF support page</Link> is the best place to start, and the
            same Sunday hours and online booking apply wherever you&rsquo;re driving from.
          </p>
          <p>
            <strong>Ready to talk?</strong> Book a free 15-minute consultation or reserve your first visit through our online Square scheduling — we
            would be glad to be part of your Herndon fertility team.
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
        Many of our Herndon patients fit visits around early-morning monitoring appointments, a lunch break, or a quiet Sunday morning when the rest
        of the week has been nothing but blood draws and ultrasounds. This page explains how fertility care works here, how we coordinate with your
        reproductive clinic&rsquo;s timeline, and how to find us in Herndon.
      </p>

      <h2>Finding Us in Herndon</h2>
      <p>
        SpringWell Acupuncture is located at 463 Carlisle Dr, Suite B, in the office park off Elden Street, minutes from downtown Herndon and the
        W&amp;OD Trail. From most Herndon neighborhoods — Franklin Farm, Fox Mill, the Elden Street corridor, and the homes around Herndon High
        School — the drive is five to ten minutes. Parking at the clinic is free and right outside the door, which matters on days when you&rsquo;re
        coming straight from a monitoring appointment and don&rsquo;t want to circle a garage.
      </p>
      <p>
        Prefer Metro? Herndon station on the Silver Line is a short drive or rideshare from the clinic, and the Fairfax Connector runs along Elden
        Street. However you get here, the trip is short enough that a fertility visit can fit into an ordinary weekday instead of becoming an
        expedition.
      </p>
      <p>
        We see patients Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM. Sunday appointments are a favorite with Herndon couples — no PTO, no
        rushing from the office, and a calmer start to the week ahead.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/fertility-journey-support.jpg" alt="Fertility acupuncture in Herndon, VA — support through your fertility journey at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <ClinicMap city="Herndon" />
      <h2>How We Help Herndon Fertility Patients</h2>
      <p>
        Fertility acupuncture at SpringWell is built around your cycle, not a generic protocol. Whether you are trying naturally, preparing for IUI, or
        in the middle of an IVF cycle, each visit is adapted to the phase you are in:
      </p>
      <ul>
        <li>
          <strong>Cycle regulation and natural conception.</strong> If your cycles are irregular, your luteal phase runs short, or ovulation is hard
          to pin down, acupuncture and herbal medicine work to restore a steadier rhythm — more predictable ovulation, a healthier uterine lining,
          and better blood flow to the pelvis. Read more in our guide to{" "}
          <Link href="/blog/fertility-acupuncture-herndon-va-natural-conception">fertility acupuncture and natural conception</Link>.
        </li>
        <li>
          <strong>IVF and IUI support.</strong> During stimulation, treatment focuses on ovarian response, lining development, and managing the
          bloating, headaches, and anxiety that often come with fertility medications. Around egg retrieval and transfer, the emphasis shifts to
          calming the nervous system, supporting implantation, and helping you rest. Our article on{" "}
          <Link href="/blog/when-to-start-acupuncture-before-ivf-iui">when to start acupuncture before IVF or IUI</Link> walks through the timing in
          detail.
        </li>
        <li>
          <strong>Stress, sleep, and the emotional side.</strong> Trying to conceive often means carrying the whole process quietly while work and
          family life don&rsquo;t slow down. Acupuncture is deeply regulating for the nervous system — most patients notice they sleep better and
          feel steadier between appointments, which makes the waiting parts of this journey more bearable.
        </li>
        <li>
          <strong>Male factor support.</strong> Fertility is a two-person equation. We also treat partners for sperm quality, stress, and sleep, and
          couples often book back-to-back appointments.
        </li>
      </ul>
      <p>
        Your full care plan lives on our main <Link href="/care/fertility-ivf-support">fertility and IVF support page</Link>, which covers how
        acupuncture and herbal medicine work together across a cycle.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/chinese-medicine-consultation.jpg" alt="Fertility acupuncture in Herndon, VA — a fertility consultation in Herndon at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <h2>How Fertility Care Works Here</h2>
      <p>
        Your first visit starts with a thorough conversation: your cycle history, any labs or imaging you have, medications, previous treatments, and
        what your reproductive endocrinologist&rsquo;s current plan looks like. From there we build a cycle-adapted plan — what we treat changes as
        you move from follicular phase to ovulation to luteal phase, and it changes again if you move into a medicated cycle.
      </p>
      <p>
        Coordination with your fertility clinic is built in. Bring your monitoring schedule, medication calendar, and transfer date, and we will time
        sessions around them — including the days that matter most, like the window around embryo transfer. If your clinic adjusts your protocol
        mid-cycle, your acupuncture plan adjusts with it. Nothing we do interferes with your medical treatment; it runs alongside it, supporting blood
        flow, hormone balance, and recovery at each step.
      </p>
      <p>
        Not sure where to begin? Our walkthrough of{" "}
        <Link href="/blog/first-fertility-acupuncture-visit-herndon-va">your first fertility acupuncture visit</Link> covers what to expect, what to
        bring, and how the first session feels. We are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue, and every new
        patient can start with a free 15-minute consultation to talk through your situation before committing to a full visit.
      </p>
    </FertilityCityPage>
  );
}
