import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "../components/icons";
import { ClinicMap } from "../components/clinic-map";
import { CityLandingPage } from "../components/city-landing-page";
import { site } from "../config/site";
import styles from "../fertility-city.module.css";

const slug = "/acupuncture-insurance-sterling-va";
const title = "Acupuncture Insurance near Sterling, VA | SpringWell Acupuncture";
const description =
  "In-network acupuncture near Sterling, VA — Anthem, CareFirst BlueCross BlueShield, Cigna and FEP Blue at SpringWell in Herndon. Verify benefits by phone or email; Sunday appointments.";
const image = "/images/pricing-acupuncture-hero.jpg";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: slug },
  openGraph: { title, description, url: slug, type: "website", images: [{ url: image, alt: "Acupuncture Insurance near Sterling, VA at SpringWell Acupuncture in Herndon" }] },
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
      "Yes — Sunday is one of our regular clinic days (9:00 AM–6:30 PM, along with Tuesday, Thursday, and Friday). Sterling patients love the Sunday option: no Route 7 or VA-7 traffic, no rushing from work, and a relaxed drive home.",
  },
  {
    question: "Does SpringWell Acupuncture take insurance?",
    answer:
      "Yes — we are in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue. To check your benefits, give us a call at 703-495-2857, or email a photo of the front and back of your insurance card along with your driver's license to info@springwellacu.com. Everything you send is kept confidential and used only to verify your insurance — we will verify your benefits and let you know what your plan covers.",
  },
];

export default function AcupunctureInsuranceSterlingVaPage() {
  return (
    <CityLandingPage
      theme="insurance"
      city="Sterling"
      slug={slug}
      title={title}
      description={description}
      eyebrow="Insurance · In-network · Benefits verified"
      heroTitle="Acupuncture Insurance near Sterling, VA"
      about={["Acupuncture insurance", "Anthem", "CareFirst BlueCross BlueShield", "Cigna", "FEP Blue"]}
      breadcrumbParent={{ name: "Pricing & Insurance", path: "/pricing" }}
      lead="SpringWell Acupuncture in Herndon is in-network with Anthem, CareFirst BlueCross BlueShield, Cigna, and FEP Blue — and we verify your benefits before your first visit, so Sterling patients know their coverage and copay up front. Sunday appointments, online booking, about 12–15 minutes away."
      image={image}
      faqs={faqs}
      closing={
        <>
          <h2>What to Expect</h2>
          <p>
            Expect clear numbers before you ever lie on the treatment table: verified benefits, your exact copay, and a care plan built around
            your condition. The clinic is about 12–15 minutes from Sterling, sessions are booked online through Square, and Sunday appointments make using
            your benefits easy to fit into a real schedule.
          </p>
          <p>
            SpringWell Acupuncture serves patients from Herndon, Reston, Sterling, Ashburn, Vienna, Tysons, and Fairfax. Wherever you&rsquo;re driving from, the same in-network plans, benefit
            verification, and Sunday hours apply.
          </p>
          <p>
            <strong>Ready to check your coverage?</strong> Call <a href="tel:+17034952857">703-495-2857</a> or email your insurance card (front and
            back) and driver&rsquo;s license to <a href="mailto:info@springwellacu.com">info@springwellacu.com</a> — confidential, and used only to
            verify your insurance. Then book your visit online; we would be glad to welcome you from Sterling.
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
        your benefits before your first visit so you know your copay, deductible status, and visit allowance up front. Sterling patients can have benefits verified before making the drive — a quick email with your card photos, and we confirm your coverage, copay, and visit allowance in advance.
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
        <img src="/images/service-acupuncture.webp" alt="Acupuncture insurance near Sterling, VA — acupuncture care covered by many plans at SpringWell Acupuncture" loading="lazy" />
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
        <img src="/images/about-springwell-user.webp" alt="Acupuncture insurance near Sterling, VA — the calm SpringWell clinic in Herndon at SpringWell Acupuncture" loading="lazy" />
      </figure>

      <h2>Getting Here from Sterling</h2>
      <p>SpringWell Acupuncture is located at 463 Carlisle Dr, Suite B, in Herndon — about 12–15 minutes from Cascades, Potomac Falls, and Sterling Park. Most Sterling patients come via VA-7 (Leesburg Pike) east or Fairfax County Parkway south, then Elden Street into the Carlisle Drive office park. Parking at the clinic is free and right outside the door.</p>
      <p>Coming from the Dulles corridor or the office parks along Route 28, the trip is equally straightforward outside rush hour, and Sunday appointments sidestep weekday traffic entirely. Many Sterling patients pair a visit with errands in Herndon or Reston and make one easy loop of it.</p>
      <p>
        We see patients Tuesday, Thursday, Friday, and Sunday, 9:00 AM–6:30 PM. Sterling patients love the Sunday option: no Route 7 or VA-7 traffic, no rushing from work, and a relaxed drive home. Every new patient can also start with a free 15-minute
        consultation to talk through your condition and coverage before committing to a full visit.
      </p>
      <ClinicMap city="Sterling" />
    </CityLandingPage>
  );
}
