import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "../components/icons";
import { ClinicMap } from "../components/clinic-map";
import { CityLandingPage } from "../components/city-landing-page";
import { site } from "../config/site";
import styles from "../fertility-city.module.css";

const slug = "/acupuncture-insurance-herndon-va";
const title = "Acupuncture Insurance in Herndon, VA | SpringWell Acupuncture";
const description =
  "In-network acupuncture in Herndon, VA — Anthem, CareFirst BlueCross BlueShield, Cigna and FEP Blue at SpringWell in Herndon. Verify benefits by phone or email; Sunday appointments.";
const image = "/images/pricing-acupuncture-hero.jpg";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: slug },
  openGraph: { title, description, url: slug, type: "website", images: [{ url: image, alt: "Acupuncture Insurance in Herndon, VA at SpringWell Acupuncture in Herndon" }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const faqs = [
  {
    question: "Which insurance plans are you in-network with?",
    answer:
      "Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. Coverage details — copays, deductibles, visit limits, and whether a referral is needed — vary by plan, which is why we verify your specific benefits before your first visit.",
  },
  {
    question: "How do I verify my acupuncture benefits?",
    answer:
      "Two easy ways: call us at 703-495-2857, or email a photo of the front and back of your insurance card along with your driver's license to info@springwellacu.com. Everything you send is kept confidential and used only to verify your insurance. We will check your benefits and let you know what your plan covers before you book.",
  },
  {
    question: "Can I come on a Sunday?",
    answer:
      "Yes — Sunday is one of our regular clinic days (9:00 AM–6:30 PM, along with Tuesday, Thursday, and Friday). Herndon patients often use Sunday appointments to come in without rearranging a workday — and to start the week feeling ahead of things instead of behind.",
  },
  {
    question: "Does SpringWell Acupuncture take insurance?",
    answer:
      "Yes — we are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. To check your benefits, give us a call at 703-495-2857, or email a photo of the front and back of your insurance card along with your driver's license to info@springwellacu.com. Everything you send is kept confidential and used only to verify your insurance — we will verify your benefits and let you know what your plan covers.",
  },
];

export default function AcupunctureInsuranceHerndonVaPage() {
  return (
    <CityLandingPage
      theme="insurance"
      city="Herndon"
      slug={slug}
      title={title}
      description={description}
      eyebrow="Insurance · In-network · Benefits verified"
      heroTitle="Acupuncture Insurance in Herndon, VA"
      about={["Acupuncture insurance", "Anthem", "CareFirst BlueCross BlueShield", "Cigna", "FEP Blue"]}
      breadcrumbParent={{ name: "Pricing & Insurance", path: "/pricing" }}
      lead="SpringWell Acupuncture in Herndon is in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue — and we verify your benefits before your first visit, so Herndon patients know their coverage and copay up front. Sunday appointments, online booking, five to ten minutes away."
      image={image}
      faqs={faqs}
      closing={
        <>
          <h2>What to Expect</h2>
          <p>
            Expect clear numbers before you ever lie on the treatment table: verified benefits, your exact copay, and a care plan built around
            your condition. The clinic is five to ten minutes from Herndon, sessions are booked online through Square, and Sunday appointments make using
            your benefits easy to fit into a real schedule.
          </p>
          <p>
            SpringWell Acupuncture serves patients from Herndon, Reston, Sterling, Ashburn, Vienna, Tysons, and Fairfax. Wherever you&rsquo;re driving from, the same in-network plans, benefit
            verification, and Sunday hours apply.
          </p>
          <p>
            <strong>Ready to check your coverage?</strong> Call <a href="tel:+17034952857">703-495-2857</a> or email your insurance card (front and
            back) and driver&rsquo;s license to <a href="mailto:info@springwellacu.com">info@springwellacu.com</a> — confidential, and used only to
            verify your insurance. Then book your visit online; we would be glad to welcome you from Herndon.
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
        Using your insurance for acupuncture should be simple. SpringWell Acupuncture in Herndon is in-network with four major plans, and we verify
        your benefits before your first visit so you know your copay, deductible status, and visit allowance up front. As a Herndon clinic, we verify benefits for neighbors every week — send your card photos before your first visit and walk in knowing exactly what your plan covers.
      </p>

      <h2>Plans We Accept</h2>
      <p>SpringWell Acupuncture is in-network with:</p>
      <ul>
        <li><strong>Anthem</strong> Blue Cross and Blue Shield plans</li>
        <li><strong>CareFirst</strong> BlueCross BlueShield</li>
        <li><strong>Cigna</strong></li>
        <li><strong>FEP Blue</strong> (Federal Employee Program)</li>
      </ul>

      <figure className={styles.inlineFigure}>
        <img src="/images/chinese-medicine-consultation.jpg" alt="Acupuncture insurance in Herndon, VA — a consultation about your care and coverage at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <h2>How Benefit Verification Works</h2>
      <p>
        Before your first visit, we check your coverage directly with your insurer. To start, either give us a call at 
        <a href="tel:+17034952857">703-495-2857</a>, or email a photo of the front and back of your insurance card along with your driver&rsquo;s
        license to <a href="mailto:info@springwellacu.com">info@springwellacu.com</a>. Everything you send is kept confidential and used only to
        verify your insurance.
      </p>
      <p>
        We will verify your benefits and let you know what your plan covers — copay or coinsurance, any deductible that applies, how many visits
        are included, and whether a referral or prior authorization is needed. Then you can book online through Square with the numbers already in
        hand. For a deeper walkthrough of copays, deductibles, and visit limits, see our guide to 
        <Link href="/blog/anthem-in-network-herndon-va">using your insurance benefits for acupuncture at SpringWell</Link>.
      </p>

      <figure className={styles.inlineFigure}>
        <img src="/images/first-session-treatment.webp" alt="Acupuncture insurance in Herndon, VA — an acupuncture treatment session at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <h2>Getting Here from Herndon</h2>
      <p>SpringWell Acupuncture is located at 463 Carlisle Dr, Suite B, in the office park off Elden Street, minutes from downtown Herndon and the W&amp;OD Trail. From Franklin Farm, Fox Mill, the Elden Street corridor, and the neighborhoods around Herndon High School, the drive is five to ten minutes, and parking at the clinic is free and right outside the door.</p>
      <p>Prefer Metro? Herndon station on the Silver Line is a short drive or rideshare from the clinic, and the Fairfax Connector runs along Elden Street. Either way, the trip is short enough that a visit fits into an ordinary weekday — before work, on a lunch break, or on a quiet Sunday.</p>
      <p>
        We see patients Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM. Herndon patients often use Sunday appointments to come in without rearranging a workday — and to start the week feeling ahead of things instead of behind. Every new patient can also start with a free 15-minute
        consultation to talk through your condition and coverage before committing to a full visit.
      </p>
      <ClinicMap city="Herndon" />
    </CityLandingPage>
  );
}
