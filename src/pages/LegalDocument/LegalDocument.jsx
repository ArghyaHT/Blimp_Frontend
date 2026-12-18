import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { DOCUMENT_MAP, TERMS_DOCUMENT } from "../../data/legalDocuments";
import styles from "./LegalDocument.module.css";

/**
 * Shared structured renderer for legal/policy sections and bullet lists.
 */
export const LegalDocumentSections = ({ sections, bodyClassName }) => {
  return (
    <div className={bodyClassName || styles.sectionsWrapper}>
      {sections.map((section) => (
        <article key={section.heading} className={styles.sectionBlock}>
          <h3>{section.heading}</h3>
          {section.blocks.map((block, bIdx) =>
            block.type === "p" ? (
              <p key={bIdx}>{block.text}</p>
            ) : (
              <ul key={bIdx} className={styles.bulletList}>
                {block.items.map((item, iIdx) => (
                  <li key={iIdx}>{item}</li>
                ))}
              </ul>
            )
          )}
        </article>
      ))}
    </div>
  );
};

const LegalDocument = ({ docKey = "terms" }) => {
  const doc = DOCUMENT_MAP[docKey] || TERMS_DOCUMENT;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [docKey]);

  return (
    <main className={styles.legalMain}>
      <section className={styles.legalContainer}>
        <header className={styles.legalHeader}>
          <h1>{doc.title}</h1>
          {doc.subtitle && <p className={styles.legalSubtitle}>{doc.subtitle}</p>}
          <nav className={styles.quickNav} aria-label="Legal & policy documents">
            <Link
              to="/terms-and-conditions"
              className={docKey === "terms" ? styles.activeTab : undefined}
            >
              Terms &amp; Conditions
            </Link>
            <Link
              to="/privacy-policy"
              className={docKey === "privacy" ? styles.activeTab : undefined}
            >
              Privacy Policy
            </Link>
            <Link
              to="/platform-fee"
              className={docKey === "fee" ? styles.activeTab : undefined}
            >
              Platform Fee
            </Link>
          </nav>
        </header>

        <LegalDocumentSections sections={doc.sections} />
      </section>
    </main>
  );
};

export default LegalDocument;
