import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "../components/icons";
import { ClinicMap } from "../components/clinic-map";
import { CityLandingPage } from "../components/city-landing-page";
import { site } from "../config/site";
import styles from "../fertility-city.module.css";

const slug = "/acupuncture-for-pain-reston-va";
const title = "Acupuncture for Pain near Reston, VA | SpringWell Acupuncture";
const description =
  "Acupuncture for pain near Reston, VA at SpringWell in Herndon — neck, back, migraine, TMJ and chronic pain care, Sunday appointments, free 15-minute consultation.";
const image = "/images/home-pain-management.webp";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: slug },
  openGraph: { title, description, url: slug, type: "website", images: [{ url: image, alt: "Acupuncture for Pain near Reston, VA at SpringWell Acupuncture in Herndon" }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const faqs = [
  {
    question: "How close are you to Reston Town Center, really?",
    answer:
      "About ten minutes by car — roughly 4–5 miles via Reston Parkway and VA-267. Many patients come on a lunch break or right after work. On Metro, it's one Silver Line stop from Reston Town Center or Wiehle–Reston East to Herndon station.",
  },
  {
    question: "What kinds of pain do you treat?",
    answer:
      "Neck and shoulder pain, low-back pain and sciatica, headache and migraine, TMJ and jaw pain, myofascial pain and trigger points, and chronic pain of many kinds. Your first visit maps your specific pattern — where it hurts, what aggravates it, and how sleep and stress feed into it — and treatment is built from there.",
  },
  {
    question: "Can I come on a Sunday?",
    answer:
      "Yes — Sunday is one of our regular clinic days (9:00 AM–6:30 PM, along with Tuesday, Thursday, and Friday). Reston patients often book Sundays so a visit does not compete with the workweek — a calmer slot, and an easier one to keep consistently.",
  },
  {
    question: "What does a first pain visit look like?",
    answer:
      "We start with your history: how the pain began, what makes it better or worse, and what you have already tried. Then a hands-on assessment of the muscles and joints involved, followed by treatment the same day. Most patients leave feeling looser and calmer, with a clear plan for next steps.",
  },
  {
    question: "Does SpringWell Acupuncture take insurance?",
    answer:
      "Yes — we are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. To check your benefits, give us a call at 703-495-2857, or email a photo of the front and back of your insurance card along with your driver's license to info@springwellacu.com. Everything you send is kept confidential and used only to verify your insurance — we will verify your benefits and let you know what your plan covers.",
  },
];

export default function AcupunctureForPainRestonVaPage() {
  return (
    <CityLandingPage
      theme="pain"
      city="Reston"
      slug={slug}
      title={title}
      description={description}
      eyebrow="Pain relief · Neck · Back · Headache"
      heroTitle="Acupuncture for Pain near Reston, VA"
      about={["Acupuncture for pain", "Neck and shoulder pain", "Low-back pain and sciatica", "Migraine", "TMJ"]}
      breadcrumbParent={{ name: "Pain Management", path: "/care/pain-management" }}
      lead="If pain is setting the terms of your days in Reston — a neck that never loosens, a back that flares on every drive, headaches that arrive on schedule — SpringWell Acupuncture in Herndon offers drug-free, pattern-based pain care about ten minutes away, with Sunday appointments and online booking."
      image={image}
      faqs={faqs}
      closing={
        <>
          <h2>What to Expect</h2>
          <p>
            Expect a calm, unhurried clinic about ten minutes from Reston, a treatment plan built around your pain pattern, and honest conversation
            about how acupuncture fits your recovery. Sessions are booked online through Square, so you can grab a Sunday slot or a weekday
            appointment the moment you need one — no phone tag required.
          </p>
          <p>
            SpringWell Acupuncture serves patients from Herndon, Reston, Sterling, Ashburn, Vienna, Tysons, and Fairfax. If you&rsquo;re coming from a neighboring town, our 
            <Link href="/care/pain-management">pain management page</Link> is the best place to start, and the same Sunday hours and online booking
            apply wherever you&rsquo;re driving from.
          </p>
          <p>
            <strong>Ready to talk?</strong> Book a free 15-minute consultation or reserve your first visit through our online Square scheduling —
            we would be glad to help you move through your days in Reston with less pain.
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
        Pain has a way of shrinking your life — the workout you skip, the drive you dread, the sleep that never quite restores you. At SpringWell
        Acupuncture, pain care starts with your pattern: which muscles are guarding, how the nervous system is amplifying signals, and what stress
        and sleep are adding to the picture. For Reston patients, the ten-minute trip matters: pain care works best when visits are easy to keep, whether that is a lunch-break appointment from the Town Center or a Sunday session with no commute attached.
      </p>

      <h2>Getting Here from Reston</h2>
      <p>SpringWell Acupuncture is located at 463 Carlisle Dr, Suite B, in Herndon — roughly 4–5 miles from most Reston neighborhoods, about a 10-minute drive. From Reston Town Center, take Reston Parkway south to VA-267 (the Dulles Toll Road) west, exit toward Herndon, and follow Elden Street into the Carlisle Drive office park. From South Reston and the Wiehle Avenue corridor, Sunrise Valley Drive and Fairfax County Parkway make the trip just as direct.</p>
      <p>Prefer Metro? Ride the Silver Line one stop west from Reston Town Center station or Wiehle–Reston East station to Herndon station, then it&rsquo;s a short drive or rideshare to the clinic. Parking at the clinic is free and right outside the door, so there is no garage to circle when you arrive.</p>
      <p>
        We see patients Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM. Reston patients often book Sundays so a visit does not compete with the workweek — a calmer slot, and an easier one to keep consistently.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/home-headaches-migraine-user.jpg" alt="Acupuncture for pain near Reston, VA — headache and migraine relief at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <ClinicMap city="Reston" />
      <h2>Pain We Treat for Reston Patients</h2>
      <p>
        Acupuncture is one of the best-studied drug-free approaches to pain: it releases tight muscle, improves local circulation, and helps the
        nervous system dial down overactive pain signaling. At SpringWell, treatment is matched to your presentation:
      </p>
      <ul>
        <li>
          <strong>Neck and shoulder pain.</strong> Desk posture, long drives on VA-267, and stress all land in the neck and shoulders first. Acupuncture releases tight trapezius and levator muscles, eases the tension headaches that travel with them, and restores freer movement. See our guide to 
          <Link href="/blog/acupuncture-for-neck-shoulder-pain-herndon-va">acupuncture for neck and shoulder pain</Link>.
        </li>
        <li>
          <strong>Low-back pain and sciatica.</strong> When pain runs from the low back into the hip or down the leg, treatment targets the muscles and nerve pathways involved, calming irritation and helping you move, sit, and sleep more comfortably. Read more about 
          <Link href="/blog/acupuncture-for-sciatica-herndon-va">acupuncture for sciatica</Link>.
        </li>
        <li>
          <strong>Headache and migraine.</strong> Recurring headaches often involve neck tension, jaw clenching, poor sleep, and stress in one pattern. Acupuncture works on the whole pattern — calming head and neck tension and helping you get ahead of triggers. Our article on 
          <Link href="/blog/acupuncture-for-migraine-herndon-va">acupuncture for migraine</Link>.
        </li>
        <li>
          <strong>TMJ and jaw pain.</strong> A tight jaw rarely travels alone: clenching, neck tension, and headaches usually come as a set. Acupuncture releases the jaw muscles and calms the clenching pattern so the jaw, neck, and head feel easy again. More on 
          <Link href="/blog/acupuncture-for-tmj-jaw-pain-herndon-va">acupuncture for TMJ and jaw pain</Link>.
        </li>
        <li>
          <strong>Myofascial pain and trigger points.</strong> Knots that refer pain to a different spot — a shoulder-blade knot that aches into the arm, a hip point that mimics sciatica — respond well to precise needling that releases taut muscle bands. See 
          <Link href="/blog/acupuncture-for-myofascial-pain-herndon-va">acupuncture for myofascial pain</Link>.
        </li>
        <li>
          <strong>Chronic pain.</strong> Pain that lingers changes how the nervous system processes signals. Acupuncture helps turn that volume down, eases stiffness, and supports the sleep and movement that recovery depends on. Read about 
          <Link href="/blog/acupuncture-for-chronic-pain-herndon-va">acupuncture for chronic pain</Link>.
        </li>
      </ul>
      <p>
        The full picture of how we approach each condition lives on our <Link href="/care/pain-management">pain management page</Link>, and every
        plan is adjusted visit by visit as your pain, movement, and sleep change.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/service-cupping.jpg" alt="Acupuncture for pain near Reston, VA — cupping therapy for tight muscles at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <h2>How Pain Care Works Here</h2>
      <p>
        Your first visit combines a thorough history with a hands-on assessment, and treatment begins the same day. Depending on your pattern, care
        may include acupuncture, electroacupuncture for stubborn muscle tension, cupping, and Chinese herbal medicine — chosen for what your body
        needs, not from a fixed menu. With graduate training in TCM gynecology alongside extensive pain-care experience, we are equally at home with
        cycle-related pain, pelvic tension, and the headaches and back pain that travel with hormonal shifts.
      </p>
      <p>
        Pain treatment is also where insurance helps most: acupuncture benefits most commonly cover pain conditions, and we are in-network with
        Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. Every new patient can start with a free 15-minute consultation to talk through
        your pain and your coverage before committing to a full visit.
      </p>
    </CityLandingPage>
  );
}
