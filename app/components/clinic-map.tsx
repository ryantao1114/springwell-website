import { site } from "../config/site";
import styles from "../fertility-city.module.css";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=SpringWell+Acupuncture,+463+Carlisle+Dr+Ste+B,+Herndon,+VA+20170";

export function ClinicMap({ city }: { city?: string }) {
  return (
    <div className={styles.mapBlock}>
      <iframe
        className={styles.mapFrame}
        src={site.mapEmbedUrl}
        title="Map to SpringWell Acupuncture in Herndon, VA"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className={styles.directionsRow}>
        <a
          className={styles.directionsButton}
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={
            city
              ? `Get directions to SpringWell Acupuncture from your location in ${city}`
              : "Get directions to SpringWell Acupuncture from your location"
          }
        >
          Get directions from your location
        </a>
        <span>Opens Google Maps with live driving time from where you are.</span>
      </div>
    </div>
  );
}
