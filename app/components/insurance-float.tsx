"use client";

import { useEffect, useState } from "react";
import styles from "../fertility-city.module.css";

export function InsuranceFloat({ city }: { city: string }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("info@springwellacu.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("springwell-insurance-float-dismissed")) return;
    const timer = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    sessionStorage.setItem("springwell-insurance-float-dismissed", "1");
    setVisible(false);
  }

  const subject = encodeURIComponent("Insurance verification request");
  const body = encodeURIComponent(
    [
      "Please verify my acupuncture insurance benefits.",
      "",
      "Full name:",
      "Date of birth:",
      "Insurance company:",
      "Member ID:",
      "Phone:",
      "",
      "(You can also attach photos of the front and back of your insurance card and your driver's license.)",
    ].join("\n"),
  );

  return (
    <>
      {visible ? (
        <div className={styles.insuranceFloat} role="complementary" aria-label="Insurance accepted">
          <button type="button" className={styles.insuranceFloatClose} aria-label="Close" onClick={dismiss}>
            ×
          </button>
          <p className={styles.insuranceFloatTitle}>We accept your insurance</p>
          <p className={styles.insuranceFloatText}>We are in-network with:</p>
          <div className={styles.insurerBadges}>
            <span className={styles.insurerBadge} style={{ color: "#003da5" }}>Anthem</span>
            <span className={styles.insurerBadge} style={{ color: "#0072bc" }}>CareFirst</span>
            <span className={styles.insurerBadge} style={{ color: "#0033a0" }}>Cigna</span>
            <span className={styles.insurerBadge} style={{ color: "#00539b" }}>FEP Blue</span>
          </div>
          <button type="button" className={styles.insuranceFloatButton} onClick={() => setOpen(true)}>
            Verify your benefits
          </button>
        </div>
      ) : null}
      {open ? (
        <div className={styles.verifyOverlay} role="dialog" aria-modal="true" aria-label="Verify your insurance benefits">
          <div className={styles.verifyCard}>
            <button type="button" className={styles.verifyClose} aria-label="Close" onClick={() => setOpen(false)}>
              ×
            </button>
            <h2 className={styles.verifyTitle}>Verify your benefits</h2>
            <p className={styles.verifyText}>
              Email us the details below and we will check your coverage before your first visit. Everything you send is kept confidential and used
              only to verify your insurance.
            </p>
            <ol className={styles.verifySteps}>
              <li>
                Send an email to{" "}
                <button type="button" className={styles.copyEmail} onClick={copyEmail} aria-label="Copy email address info@springwellacu.com">
                  info@springwellacu.com
                  <span className={styles.copyEmailHint}>{copied ? "Copied!" : "Tap to copy"}</span>
                </button>
              </li>
              <li>
                Include your <strong>full name</strong>, <strong>date of birth</strong>, <strong>insurance company</strong>, <strong>member ID</strong>{" "}
                and <strong>phone number</strong>
              </li>
              <li>
                Or simply attach photos of the <strong>front and back of your insurance card</strong> and your <strong>driver&apos;s license</strong>
              </li>
            </ol>
            <a
              className={styles.verifySubmit}
              href={`mailto:info@springwellacu.com?subject=${subject}&body=${body}`}
              onClick={copyEmail}
            >
              Email us now
            </a>
            <p className={styles.verifyNote}>
              {copied ? "Email address copied — if your mail app did not open, paste it into a new message." : "No mail app set up? Tap the email address above to copy it."}
            </p>
            <p className={styles.verifyNote}>Prefer to talk? Call 703-495-2857 and we will verify your benefits by phone.</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
