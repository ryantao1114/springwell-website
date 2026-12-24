import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "../components/icons";
import { ClinicMap } from "../components/clinic-map";
import { FertilityCityPage } from "../components/fertility-city-page";
import { site } from "../config/site";
import styles from "../fertility-city.module.css";

const slug = "/fertility-acupuncture-reston-va";
const title = "Fertility Acupuncture near Reston, VA | SpringWell Acupuncture";
const description =
  "Fertility acupuncture near Reston, VA with IVF/IUI cycle support at SpringWell in Herndon — Sunday appointments, free 15-minute consultation, book online.";
const image = "/images/home-fertility-family.jpg";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: slug },
  openGraph: { title, description, url: slug, type: "website", images: [{ url: image, alt: "Fertility acupuncture near Reston, VA at SpringWell Acupuncture in Herndon" }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const faqs = [
  {
    question: "How close are you to Reston Town Center, really?",
    answer:
      "About ten minutes by car — roughly 4–5 miles via Reston Parkway and VA-267. Many patients come on a lunch break or right after work. On Metro, it's one Silver Line stop from Reston Town Center or Wiehle–Reston East to Herndon station.",
  },
  {
    question: "I'm in the middle of an IVF cycle. Is it too late to start?",
    answer:
      "Not at all. Patients start at every stage — before stimulation, during monitoring, and around transfer. The treatment simply adapts to where you are in the cycle. If your transfer date is already set, tell us when you book so we can schedule around it.",
  },
  {
    question: "Can I come on a Sunday?",
    answer:
      "Yes — Sunday is one of our regular clinic days (9:00 AM–6:30 PM, along with Tuesday, Thursday, and Friday). Reston couples often use Sunday appointments so both partners can come without taking time off work.",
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

export default function FertilityAcupunctureRestonPage() {
  return (
    <FertilityCityPage
      city="Reston"
      slug={slug}
      title={title}
      description={description}
      lead="If you live or work in Reston and are trying to conceive — naturally, with IUI, or through IVF — SpringWell Acupuncture in Herndon is about ten minutes from your door. We specialize in fertility-focused acupuncture and Chinese herbal medicine, with graduate training in TCM gynecology behind every treatment plan."
      image={image}
      faqs={faqs}
      closing={
        <>
          <h2>What to Expect</h2>
          <p>
            Expect a calm, unhurried clinic ten minutes from Reston, a treatment plan that follows your cycle rather than a template, and honest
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
            would be glad to be part of your Reston fertility team.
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
        Many of our Reston patients come to us between monitoring appointments, on a lunch break from the Town Center, or on a quiet Sunday morning
        when the rest of the week has been nothing but blood draws and ultrasounds. This page explains how fertility care works here, how we coordinate
        with your reproductive clinic&rsquo;s timeline, and how to get to us from Reston.
      </p>

      <h2>Getting Here from Reston</h2>
      <p>
        SpringWell Acupuncture is located at 463 Carlisle Dr, Suite B, in Herndon — roughly 4–5 miles from most Reston neighborhoods, about a 10-minute
        drive. From Reston Town Center, take Reston Parkway south to VA-267 (the Dulles Toll Road) west, exit toward Herndon, and follow Elden Street
        into the Carlisle Drive office park. From South Reston and the Wiehle Avenue corridor, the trip is even more direct via Sunrise Valley Drive and
        Fairfax County Parkway.
      </p>
      <p>
        Prefer Metro? The Silver Line makes this an easy car-free trip: ride from Reston Town Center station or Wiehle–Reston East station one stop west
        to Herndon station, then it&rsquo;s a short drive or rideshare to the clinic. Parking at the clinic is free and right outside the door, which
        matters on days when you&rsquo;re coming straight from an early-morning monitoring appointment and don&rsquo;t want to circle a garage.
      </p>
      <p>
        We see patients Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM. Sunday appointments are a favorite with Reston couples — no PTO, no
        rushing from the office, and a calmer start to the week ahead.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/fertility-support.webp" alt="Fertility acupuncture near Reston, VA — fertility acupuncture support at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <ClinicMap city="Reston" />
      <h2>How We Help Reston Fertility Patients</h2>
      <p>
        Fertility acupuncture at SpringWell is built around your cycle, not a generic protocol. Whether you are trying naturally, preparing for IUI, or in
        the middle of an IVF cycle, each visit is adapted to the phase you are in:
      </p>
      <ul>
        <li>
          <strong>Cycle regulation and natural conception.</strong> If your cycles are irregular, your luteal phase runs short, or ovulation is hard to
          pin down, acupuncture and herbal medicine work to restore a steadier rhythm — more predictable ovulation, a healthier uterine lining, and
          better blood flow to the pelvis. Read more in our guide to{" "}
          <Link href="/blog/fertility-acupuncture-herndon-va-natural-conception">fertility acupuncture and natural conception</Link>.
        </li>
        <li>
          <strong>IVF and IUI support.</strong> During stimulation, treatment focuses on ovarian response, lining development, and managing the bloating,
          headaches, and anxiety that often come with fertility medications. Around egg retrieval and transfer, the emphasis shifts to calming the
          nervous system, supporting implantation, and helping you rest. Our article on{" "}
          <Link href="/blog/when-to-start-acupuncture-before-ivf-iui">when to start acupuncture before IVF or IUI</Link> walks through the timing in
          detail.
        </li>
        <li>
          <strong>Stress, sleep, and the emotional side.</strong> Trying to conceive in a high-achieving community like Reston often means carrying the
          whole process quietly while work doesn&rsquo;t slow down. Acupuncture is deeply regulating for the nervous system — most patients notice they
          sleep better and feel steadier between appointments, which makes the waiting parts of this journey more bearable.
        </li>
        <li>
          <strong>Male factor support.</strong> Fertility is a two-person equation. We also treat partners for sperm quality, stress, and sleep, and
          couples from Reston often book back-to-back appointments.
        </li>
      </ul>
      <p>
        Your full care plan lives on our main <Link href="/care/fertility-ivf-support">fertility and IVF support page</Link>, which covers how
        acupuncture and herbal medicine work together across a cycle.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/first-session-rest.webp" alt="Fertility acupuncture near Reston, VA — resting during a fertility acupuncture session at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <h2>How Fertility Care Works Here</h2>
      <p>
        Your first visit starts with a thorough conversation: your cycle history, any labs or imaging you have, medications, previous treatments, and
        what your reproductive endocrinologist&rsquo;s current plan looks like. From there we build a cycle-adapted plan — what we treat changes as you
        move from follicular phase to ovulation to luteal phase, and it changes again if you move into a medicated cycle.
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
