"use client";

import { yearsOfExperience } from "@/lib/content/experience";
import styles from "./StickyNav.module.css";

// Client component so the count stays current between deploys.
export function ExperienceBadge() {
  const years = yearsOfExperience();
  const full = `${years}+ years of software engineering experience`;

  return (
    <span
      className={styles.experience}
      title={full}
      aria-label={full}
      data-track-id="nav-experience"
      suppressHydrationWarning
    >
      {years}+ YRS
    </span>
  );
}
