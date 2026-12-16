import React from "react";
import styles from "./RankMedal.module.css";

const RANK_CONFIG = {
  1: { className: styles.gold, label: "Gold Medal (1st place)" },
  2: { className: styles.silver, label: "Silver Medal (2nd place)" },
  3: { className: styles.bronze, label: "Bronze Medal (3rd place)" },
};

const RankMedal = ({ rank }) => {
  const config = RANK_CONFIG[rank];
  if (!config) return null;

  return (
    <span
      className={`${styles.medal} ${config.className} notranslate`}
      role="img"
      aria-label={config.label}
      title={config.label}
    >
      <span className={styles.innerRing}>
        <span className={styles.rankNumber}>{rank}</span>
      </span>
    </span>
  );
};

export default RankMedal;
