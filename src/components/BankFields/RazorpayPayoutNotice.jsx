import React from "react";
import razorpayLogo from "../../assets/razorpayLogo.png";
import styles from "./RazorpayPayoutNotice.module.css";

/**
 * Shared disclosure card explaining that beneficiary bank account details
 * are collected exclusively for credit-only campaign payouts via Razorpay.
 */
export const RazorpayPayoutNotice = () => {
  return (
    <section className={styles.noticeCard} aria-label="Razorpay payout information">
      <div className={styles.noticeHeader}>
        <div className={styles.brandGroup}>
          <span className={styles.poweredTag}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Fund Disbursements Handled via
          </span>
          <img
            src={razorpayLogo}
            alt="Razorpay"
            className={styles.razorpayLogoImg}
          />
        </div>
        <span className={styles.payoutBadge}>Payouts Only • Never Charged</span>
      </div>

      <ul className={styles.noticePoints}>
        <li>
          <strong>Credit-only beneficiary account:</strong> Used strictly to
          verify your bank details and disburse raised campaign funds through{" "}
          <strong>Razorpay</strong> (IMPS / NEFT / RTGS). Your account will{" "}
          <strong>never</strong> be debited or charged.
        </li>
        <li>
          <strong>Fee &amp; settlement transparency:</strong> Donations collected
          via Razorpay Checkout are settled after disclosed platform commission
          (where applicable), Razorpay payment/payout processing fees, and
          applicable taxes. Optional donor tips go to Blimp and are excluded
          from campaign payouts.{" "}
          <button
            type="button"
            className={styles.policyLinkBtn}
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("open-privacy-policy", { detail: { type: "fee" } })
              )
            }
          >
            How BLIMP&apos;s Platform Fee Works
          </button>
          .
        </li>
        <li>
          <strong>Verification required:</strong> Valid Account Holder Name,
          Account Number, IFSC code, and KYC verification are required before
          withdrawing funds.
        </li>
      </ul>
    </section>
  );
};

/**
 * Shared authorization checkbox requiring explicit consent to share
 * beneficiary bank details with Razorpay for campaign payout disbursements.
 */
export const RazorpayPayoutConsent = ({
  checked,
  onChange,
  error,
  inputRef,
  contextLabel = "launch or update this campaign",
}) => {
  const openPolicy = (type) => {
    window.dispatchEvent(
      new CustomEvent("open-privacy-policy", { detail: { type } })
    );
  };

  return (
    <section className={styles.consentWrapper}>
      <label className={styles.consentLabel}>
        <input
          ref={inputRef}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span>
          I confirm these bank account details belong to the authorized campaign
          beneficiary, and I authorize <strong>The Blimp Foundation</strong> to
          share them with <strong>Razorpay</strong> solely to verify the
          account and disburse campaign payouts when I {contextLabel}, under the{" "}
          <button
            type="button"
            className={styles.policyLinkBtn}
            onClick={() => openPolicy("terms")}
          >
            Terms of Service
          </button>{" "}
          and{" "}
          <button
            type="button"
            className={styles.policyLinkBtn}
            onClick={() => openPolicy("privacy")}
          >
            Privacy Policy
          </button>
          .
        </span>
      </label>

      {error && <p className={styles.errorText}>{error}</p>}
    </section>
  );
};
