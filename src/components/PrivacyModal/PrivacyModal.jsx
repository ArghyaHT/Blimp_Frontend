import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DOCUMENT_MAP } from "../../data/legalDocuments";
import { LegalDocumentSections } from "../../pages/LegalDocument/LegalDocument";
import style from "./PrivacyModal.module.css";

const PrivacyModal = () => {
  const [showConsentBanner, setShowConsentBanner] = useState(false);
  const [showFullPolicyModal, setShowFullPolicyModal] = useState(false);
  const [modalType, setModalType] = useState("privacy"); // "privacy" | "terms" | "cookies"

  useEffect(() => {
    // Check if consent has already been accepted in localStorage
    const consentAccepted = localStorage.getItem("blimp_privacy_consent");
    if (!consentAccepted) {
      setShowConsentBanner(true);
    }

    // Listen for custom events to open policy modals anytime (e.g. from footer links)
    const handleOpenPrivacy = (e) => {
      setModalType(e?.detail?.type || "privacy");
      setShowFullPolicyModal(true);
    };

    window.addEventListener("open-privacy-policy", handleOpenPrivacy);
    return () => window.removeEventListener("open-privacy-policy", handleOpenPrivacy);
  }, []);

  const handleAcceptConsent = () => {
    localStorage.setItem("blimp_privacy_consent", "accepted");
    setShowConsentBanner(false);
  };

  const openFullNotice = (type = "privacy") => {
    setModalType(type);
    setShowFullPolicyModal(true);
  };

  return (
    <>
      {/* Floating Consent Card (Pixel-perfect matching user's screenshot) */}
      {showConsentBanner && (
        <div className={style.privacyCardOverlay}>
          <div className={style.privacyCard}>
            <h3 className={style.privacyTitle}>Privacy Information</h3>

            <p className={style.privacyText}>
              We and our vendors use cookies and similar technologies that analyze
              how you use our site to help people help each other, save your
              preferences, provide you with a meaningful experience, and assist in
              our marketing efforts. By staying on this site or clicking "Okay", you
              consent to the use of these technologies as explained in our{" "}
              <span
                className={style.privacyLink}
                onClick={() => openFullNotice("privacy")}
              >
                Privacy Notice
              </span>{" "}
              and{" "}
              <span
                className={style.privacyLink}
                onClick={() => openFullNotice("cookies")}
              >
                Cookie Policy
              </span>
              , and agree to our{" "}
              <span
                className={style.privacyLink}
                onClick={() => openFullNotice("terms")}
              >
                Terms of Service
              </span>
              .
            </p>

            <button className={style.okayBtn} onClick={handleAcceptConsent}>
              Okay
            </button>

            <div className={style.privacyFooterRow}>
              <button
                className={style.iconBtn}
                title="Cookie Settings"
                onClick={() => openFullNotice("cookies")}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
              </button>

              <button
                className={style.privacyFooterLink}
                onClick={() => openFullNotice("privacy")}
              >
                See Our Privacy Notice
              </button>

              <button
                className={style.iconBtn}
                title="Language Options"
                onClick={() => openFullNotice("privacy")}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 8 6 6"></path>
                  <path d="m4 14 6-6 2-3"></path>
                  <path d="M2 5h12"></path>
                  <path d="M7 2h1"></path>
                  <path d="m22 22-5-10-5 10"></path>
                  <path d="M14 18h6"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Privacy Notice & Terms Modal View */}
      {showFullPolicyModal && (
        <div
          className={style.fullModalOverlay}
          onClick={() => setShowFullPolicyModal(false)}
        >
          <div
            className={style.fullModalBox}
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const activeDoc =
                DOCUMENT_MAP[modalType] || DOCUMENT_MAP.privacy;
              const pageRoute =
                modalType === "terms"
                  ? "/terms-and-conditions"
                  : modalType === "fee"
                  ? "/platform-fee"
                  : "/privacy-policy";
              return (
                <>
                  <div className={style.fullModalHeader}>
                    <div>
                      <h2>{activeDoc.title}</h2>
                      {activeDoc.subtitle && (
                        <p className={style.modalSubtitle}>{activeDoc.subtitle}</p>
                      )}
                    </div>
                    <button
                      className={style.closeBtn}
                      onClick={() => setShowFullPolicyModal(false)}
                    >
                      ✕
                    </button>
                  </div>

                  <div className={style.fullModalBody}>
                    <LegalDocumentSections
                      sections={activeDoc.sections}
                      bodyClassName={style.modalSectionsWrapper}
                    />
                  </div>

                  <div className={style.fullModalFooter}>
                    <Link
                      to={pageRoute}
                      className={style.fullPageLink}
                      onClick={() => setShowFullPolicyModal(false)}
                    >
                      Open Full Page &rarr;
                    </Link>
                    <button
                      className="glossy-btn"
                      style={{
                        paddingInline: "2.2rem",
                        height: "3.4rem",
                        fontSize: "1.35rem",
                      }}
                      onClick={() => setShowFullPolicyModal(false)}
                    >
                      Close
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </>
  );
};

export default PrivacyModal;
