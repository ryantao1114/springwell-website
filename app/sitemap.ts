import type { MetadataRoute } from "next";
import { site } from "./config/site";

const routes = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.9 },
  { path: "/services", priority: 0.9 },
  { path: "/services/acupuncture", priority: 0.85 },
  { path: "/services/cupping", priority: 0.85 },
  { path: "/services/herbal-medicine", priority: 0.85 },
  { path: "/specialist", priority: 0.9 },
  { path: "/care/womens-health", priority: 0.95 },
  { path: "/care/fertility-ivf-support", priority: 0.95 },
  { path: "/care/pain-management", priority: 0.95 },
  { path: "/care/stress-sleep", priority: 0.95 },
  { path: "/care/digestive-support", priority: 0.85 },
  { path: "/fertility-acupuncture-herndon-va", priority: 0.85 },
  { path: "/fertility-acupuncture-reston-va", priority: 0.85 },
  { path: "/fertility-acupuncture-sterling-va", priority: 0.85 },
  { path: "/fertility-acupuncture-ashburn-va", priority: 0.85 },
  { path: "/pricing", priority: 0.8 },
  { path: "/new-patients", priority: 0.9 },
  { path: "/blog", priority: 0.85 },
  { path: "/blog/adenomyosis-ivf-acupuncture", priority: 0.8 },
  { path: "/blog/renjinming-dai-bioengineering-informed-acupuncture-publication", priority: 0.8 },
  { path: "/blog/first-fertility-acupuncture-visit-herndon-va", priority: 0.8 },
  { path: "/blog/fertility-acupuncture-herndon-va-natural-conception", priority: 0.8 },
  { path: "/blog/when-to-start-acupuncture-before-ivf-iui", priority: 0.8 },
  { path: "/blog/acupuncture-ivf-iui-success-rates-reston-herndon-va", priority: 0.8 },
  { path: "/blog/acupuncture-embryo-quality-ivf-meta-analysis-2026", priority: 0.8 },
  { path: "/blog/acupuncture-migraine-meta-analysis-2025", priority: 0.8 },
  { path: "/blog/acupuncture-anxiety-meta-analysis-2026", priority: 0.8 },
  { path: "/blog/acupuncture-for-insomnia-herndon-va", priority: 0.8 },
  { path: "/blog/acupuncture-for-sciatica-herndon-va", priority: 0.8 },
  { path: "/blog/acupuncture-for-neck-shoulder-pain-herndon-va", priority: 0.8 },
  { path: "/blog/acupuncture-for-migraine-herndon-va", priority: 0.8 },
  { path: "/blog/acupuncture-for-tmj-jaw-pain-herndon-va", priority: 0.8 },
  { path: "/blog/acupuncture-for-chronic-pain-herndon-va", priority: 0.8 },
  { path: "/blog/acupuncture-for-myofascial-pain-herndon-va", priority: 0.8 },
  { path: "/blog/acupuncture-for-ibs-herndon-va", priority: 0.8 },
  { path: "/blog/acupuncture-for-pcos-herndon-va", priority: 0.8 },
  { path: "/blog/anthem-in-network-herndon-va", priority: 0.8 },
  { path: "/faq", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/book", priority: 0.95 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route.path, site.url).toString(),
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
