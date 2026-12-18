import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import style from "./CheckOutPage.module.css";
import {
  CreditCardIcon,
  FacebookIcon,
  InstagramIcon,
  TwitterXIcon,
  WhatsappIcon,
} from "../../icons";
import ProgressBar from "../../components/ProgressBar/ProgressBar";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import Switch from "react-switch";
import {
  SiAmericanexpress,
  SiGooglepay,
  SiMastercard,
  SiPaytm,
  SiPhonepe,
  SiVisa,
} from "react-icons/si";
import razorpayLogo from "../../assets/razorpayLogo.png";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/api";
import { showSuccessModal } from "../../utils/successModal";

const CheckOutPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [selectedTab, setSelectedTab] = useState("Give Once");
  const [openCustomTipInput, setOpenCustomTipInput] = useState(false);

  const [donationCheck, setDonationCheck] = useState(false);

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [personalEmail, setPersonalEmail] = useState("");

  const [firstnameError, setFirstnameError] = useState("");
  const [lastnameError, setLastnameError] = useState("");
  const [personalEmailError, setPersonalEmailError] = useState("");
  const [paymentConsent, setPaymentConsent] = useState(false);
  const [paymentConsentError, setPaymentConsentError] = useState("");

  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const consentRef = useRef(null);

  const [value, setValue] = useState([0, 8]);

  // ------------------------------------
  // DONATION AMOUNT
  // ------------------------------------

  const donationAmounts = [25, 50, 100, 500, 1000];

  const [donationAmount, setDonationAmount] = useState(1000);

  // ------------------------------------
  // CUSTOM TIP
  // ------------------------------------

  const [customTip, setCustomTip] = useState("");


  const location = useLocation();
  const locationState = location.state || {};

  const isArticle = Boolean(
    locationState?.isArticle ||
    locationState?.articleItem ||
    (!locationState?.campaign_name && (locationState?.title || locationState?.article_id))
  );

  const article = locationState?.articleItem || (isArticle ? locationState : null);
  const campaign = isArticle ? null : locationState;

  const currencySymbol = isArticle ? "₹" : (campaign?.country?.symbol || "₹");
  const currencyCode = isArticle ? "INR" : (campaign?.country?.currency || campaign?.country?.currency_code || "INR");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (selectedTab === "Monthly") {
      setDonationCheck(false);
    }
    setPaymentConsent(false);
    setPaymentConsentError("");
  }, [selectedTab]);

  useEffect(() => {
    if (donationCheck) {
      setFirstnameError("");
      setLastnameError("");
      setPersonalEmailError("");
    }
  }, [donationCheck]);

  console.log({ campaign, article, isArticle }, "in checkout page");

  // ------------------------------------
  // CALCULATE TIP
  // ------------------------------------

  const tipPercentage = Number(value[1]) || 0;

  const percentageTip =
    (Number(donationAmount) * tipPercentage) / 100;

  const customTipAmount =
    customTip !== "" && !isNaN(Number(customTip))
      ? Number(customTip)
      : 0;

  const tipAmount =
    customTip !== ""
      ? customTipAmount
      : percentageTip;

  const totalAmount =
    Number(donationAmount) + Number(tipAmount);
  const campaignAmount = Number(donationAmount) || 0;
  const blimpTipAmount = Number(tipAmount) || 0;

  // ------------------------------------
  // FORMAT CURRENCY
  // ------------------------------------

  const formatCurrency = (amount) => {
    return `${currencySymbol}${Number(amount).toFixed(2)}`;
  };

  // ------------------------------------
  // SELECT DONATION
  // ------------------------------------

  const handleDonationAmount = (amount) => {
    setDonationAmount(amount);
  };

  // ------------------------------------
  // CUSTOM TIP
  // ------------------------------------

  const handleCustomTipChange = (e) => {
    const inputValue = e.target.value;

    if (/^\d*\.?\d*$/.test(inputValue)) {
      setCustomTip(inputValue);

      if (inputValue !== "") {
        setValue([0, 0]);
      }
    }
  };

  // ------------------------------------
  // DONATE
  // ------------------------------------

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => {
        resolve(true);
      };

      script.onerror = () => {
        resolve(false);
      };

      document.body.appendChild(script);
    });
  };

  const verifyDonation = async (paymentResponse) => {
    try {
      const verifyData = {
        campaign_id: campaign?.id || null,
        article_id: article?.id || null,
        razorpay_order_id: paymentResponse.razorpay_order_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
      };

      console.log("Verify Payment Data:", verifyData);

      const response = await api.post("/verifyDonation", verifyData);
      const result = response.data;

      console.log("Verify Donation Response:", result);

      if (result?.code === 200) {
        showSuccessModal(
          "Donation successful! Payment processed securely via Razorpay.",
          {
            title: "Thank You!",
            buttonText: "Done",
            onClose: () => {
              window.scrollTo(0, 0);
              navigate("/");
            },
          }
        );
      } else {
        alert(result?.message || "Payment verification failed. If money was deducted, status will update shortly.");
      }
    } catch (error) {
      console.error("Payment Verification Error:", error);
      alert(
        error.response?.data?.message ||
        "Payment verification process had an issue. If money was deducted, your donation status will update automatically."
      );
    }
  };

  const verifySubscription = async (paymentResponse) => {
    try {
      const verifyData = {
        razorpay_subscription_id: paymentResponse.razorpay_subscription_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
      };

      console.log("Verify Subscription Data:", verifyData);

      const response = await api.post("/verify-subscription", verifyData);
      const result = response.data;

      console.log("Verify Subscription Response:", result);

      if (result?.code === 200) {
        showSuccessModal(
          "Monthly Subscription successful! Recurring payments processed securely via Razorpay.",
          {
            title: "Subscription Active!",
            buttonText: "Done",
            onClose: () => {
              window.scrollTo(0, 0);
              navigate("/");
            },
          }
        );
      } else {
        alert(result?.message || "Subscription verification failed. If money was deducted, status will update shortly.");
      }
    } catch (error) {
      console.error("Subscription Verification Error:", error);
      alert(
        error.response?.data?.message ||
        "Subscription verification process had an issue. Status will update automatically."
      );
    }
  };

  const handleDonate = async () => {
    let valid = true;
    let firstInvalidEl = null;

    setFirstnameError("");
    setLastnameError("");
    setPersonalEmailError("");
    setPaymentConsentError("");

    const isMonthly = selectedTab === "Monthly";

    // Validate personal information if NOT anonymous OR if Monthly subscription selected
    if (isMonthly || !donationCheck) {
      if (!firstname.trim()) {
        setFirstnameError("First name is required");
        firstInvalidEl ||= firstNameRef.current;
        valid = false;
      }

      if (!lastname.trim()) {
        setLastnameError("Last name is required");
        firstInvalidEl ||= lastNameRef.current;
        valid = false;
      }

      if (!personalEmail.trim()) {
        setPersonalEmailError("Email is required");
        firstInvalidEl ||= emailRef.current;
        valid = false;
      } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personalEmail)
      ) {
        setPersonalEmailError("Please enter a valid email");
        firstInvalidEl ||= emailRef.current;
        valid = false;
      }
    }

    if (!paymentConsent) {
      setPaymentConsentError(
        "Please acknowledge Razorpay payment processing and our Terms & Privacy Policy before continuing."
      );
      firstInvalidEl ||= consentRef.current;
      valid = false;
    }

    if (!valid) {
      if (firstInvalidEl) {
        firstInvalidEl.scrollIntoView({ behavior: "smooth", block: "center" });
        firstInvalidEl.focus({ preventScroll: true });
      }
      return;
    }

    try {
      // ------------------------------------
      // LOAD RAZORPAY
      // ------------------------------------

      const loaded = await loadRazorpay();

      if (!loaded) {
        alert(
          "Razorpay SDK failed to load. Please check your internet connection."
        );
        return;
      }

      // ------------------------------------
      // DONATION DATA
      // ------------------------------------

      const donationData = {
        user_id: user?.id || null,
        campaign_id: campaign?.id || null,
        article_id: article?.id || null,

        total_amount: Number(totalAmount),
        tip_amount: Number(tipAmount),
        tip_percent: Number(tipPercentage),
        currency: currencyCode,

        first_name: donationCheck ? "Anonymous" : firstname.trim(),
        last_name: donationCheck ? "Donor" : lastname.trim(),
        email: donationCheck ? "anonymous@blimp.org" : personalEmail.trim(),

        is_supporters: 0,
        is_email_subscribed: 0,
        is_anonymous: donationCheck ? 1 : 0,
      };

      console.log("Donation Data:", donationData);

      const isMonthly = selectedTab === "Monthly";

      // ------------------------------------
      // MONTHLY RECURRING SUBSCRIPTION FLOW
      // ------------------------------------

      if (isMonthly) {
        const response = await api.post("/create-subscription", donationData);
        const result = response.data;

        console.log("Subscription API Response:", result);

        if (result.code !== 200) {
          alert(result.message || "Unable to create monthly subscription");
          return;
        }

        const subData = result.data;
        const checkoutKey = String(subData?.razorpay_key || "").trim();
        if (
          !checkoutKey ||
          (import.meta.env.DEV && !checkoutKey.startsWith("rzp_test_"))
        ) {
          alert(
            !checkoutKey
              ? "Razorpay key is missing from the backend response. Restart the backend and try again."
              : "Live Razorpay keys are blocked in local development. Configure Test Mode keys on the backend.",
          );
          return;
        }

        const options = {
          key: checkoutKey,
          subscription_id: subData.razorpay_subscription_id,
          name: "The Blimp Foundation",
          description: isArticle
            ? `Monthly: ${article?.title || "Article"} (${currencySymbol}${totalAmount}/mo)`
            : `Monthly: ${campaign?.campaign_name || "Campaign"} (${currencySymbol}${totalAmount}/mo)`,
          prefill: {
            name: donationCheck ? "Anonymous Donor" : `${firstname.trim()} ${lastname.trim()}`.trim(),
            email: donationCheck ? "anonymous@blimp.org" : personalEmail.trim(),
          },
          notes: {
            campaign_id: campaign?.id || null,
            article_id: article?.id || null,
            payment_flow: "monthly_subscription",
            razorpay_consent: "accepted",
          },
          handler: async function (paymentResponse) {
            console.log("Razorpay Subscription Response:", paymentResponse);
            await verifySubscription(paymentResponse);
          },
          modal: {
            ondismiss: function () {
              console.log("Razorpay checkout closed");
            },
          },
          theme: {
            color: "#3399cc",
          },
        };

        const razorpay = new window.Razorpay(options);

        razorpay.on("payment.failed", function (response) {
          console.error("Razorpay subscription payment failed:", response.error);
          alert(response.error?.description || "Subscription payment failed. Please try again.");
        });

        razorpay.open();
        return;
      }

      // ------------------------------------
      // SINGLE ("GIVE ONCE") DONATION FLOW
      // ------------------------------------

      const response = await api.post("/donation", donationData);

      const result = await response.data;

      console.log("Donation API Response:", result);

      if (result.code !== 200) {
        alert(result.message || "Unable to create donation");
        return;
      }

      const donation = result.data;

      console.log("Created Donation:", donation);

      const checkoutKey = String(donation?.razorpay_key || "").trim();
      if (
        !checkoutKey ||
        (import.meta.env.DEV && !checkoutKey.startsWith("rzp_test_"))
      ) {
        alert(
          !checkoutKey
            ? "Razorpay key is missing from the backend response. Restart the backend and try again."
            : "Live Razorpay keys are blocked in local development. Configure Test Mode keys on the backend.",
        );
        return;
      }

      const options = {
        key: checkoutKey,

        // Use the original donor amount in their currency
        amount: Math.round(Number(totalAmount) * 100),

        // Use currency code
        currency: currencyCode,

        name: "The Blimp Foundation",

        description: isArticle
          ? `${article?.title || "Article Donation"} (${currencySymbol}${totalAmount})`
          : `${campaign?.campaign_name || "Campaign"} (${currencySymbol}${totalAmount})`,

        order_id: donation.razorpay_order_id,

        prefill: {
          name: donationCheck ? "Anonymous Donor" : `${firstname.trim()} ${lastname.trim()}`.trim(),
          email: donationCheck ? "anonymous@blimp.org" : personalEmail.trim(),
        },

        notes: {
          campaign_id: campaign?.id || null,
          article_id: article?.id || null,
          donation_id: donation.id,
          payment_flow: "one_time",
          razorpay_consent: "accepted",
        },

        handler: async function (paymentResponse) {
          console.log(
            "Razorpay Payment Response:",
            paymentResponse
          );

          await verifyDonation(paymentResponse);
        },

        modal: {
          ondismiss: function () {
            console.log("Razorpay checkout closed");
          },
        },

        theme: {
          color: "#3399cc",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error(
          "Razorpay payment failed:",
          response.error
        );

        alert(
          response.error?.description ||
          "Payment failed. Please try again."
        );
      });

      razorpay.open();
    } catch (error) {
      console.error("Donation Error:", error);

      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error?.description ||
        error.message ||
        "Something went wrong while processing your donation.";

      alert(errorMessage);
    }
  };
  const targetVal = Number(campaign?.target_amount ?? campaign?.targetAmount ?? 0);
  const raisedVal = Number(campaign?.raised_amount ?? campaign?.raisedAmount ?? 0);
  const remainingAmount = Math.max(0, targetVal - raisedVal);

  return (
    <main>
      <section className={style.checkoutSectionContainer}>
        <div>
          <div>
            <p>{isArticle ? (article?.title || "Article") : (campaign?.campaign_name || "Campaign")}</p>
            {isArticle ? (
              <p>Empower independent journalism and stories. Help us amplify</p>
            ) : (
              <p>Still {currencySymbol}{remainingAmount} to go. Help us amplify</p>
            )}
          </div>

          <div>
            {/* <img
              src="https://cdn.sanity.io/images/2ejqxsnu/production/d6965115d7edc08e1417b0a9ae13aca2117c51b0-1280x760.jpg?w=3840&q=75&fit=clip&auto=format"
              alt=""
            /> */}

            {/* <div className={style.donationContainer}>
              <p>
                Published by: <b>Arghya Ghosh</b>
              </p>

              <ProgressBar
                raisedAmount={3000}
                targetAmount={10000}
                percentageAchieved={60}
                donationCount={500000}
                currency={"dollar"}
                symbol={"$"}
              />

              <div className={style.linkContainer}>
                <div>
                  <button>
                    <InstagramIcon />
                  </button>
                  <button>
                    <FacebookIcon />
                  </button>
                  <button>
                    <TwitterXIcon />
                  </button>
                  <button>
                    <WhatsappIcon />
                  </button>
                </div>
              </div>
            </div> */}

            <div className={style.donationFormContainer}>
              <div className={style.donationTabContainer}>
                {["Give Once", "Monthly"].map((item) => {
                  return (
                    <button
                      key={item}
                      onClick={() => {
                        setSelectedTab(item);
                      }}
                      style={{
                        backgroundColor:
                          selectedTab === item
                            ? "var(--btn-base-color)"
                            : "#fff",
                        color:
                          selectedTab === item
                            ? "#000"
                            : "var(--text-primary)",
                      }}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <p>Boost your impact by giving monthly</p>

              <div>
                {donationAmounts.map((amount) => {
                  return (
                    <div
                      key={amount}
                      onClick={() => {
                        handleDonationAmount(amount);
                      }}
                      style={{
                        backgroundColor:
                          donationAmount === amount
                            ? "var(--btn-base-color)"
                            : "#fff",
                        cursor: "pointer",
                      }}
                    >
                      <p>{currencySymbol}{amount}</p>
                    </div>
                  );
                })}
              </div>

              {/* <div>
                <p>{campaign.country.symbol}</p>
                <p>{Number(donationAmount).toFixed(2)}</p>
              </div> */}

              <div>
                <p>{currencySymbol}</p>
                <input
                  type="text"
                  inputMode="decimal"
                  value={donationAmount}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (/^\d*\.?\d{0,2}$/.test(value)) {
                      setDonationAmount(value);
                    }
                  }}
                />
              </div>

              <div>
                <p>Tip our services</p>
                <p>
                  The Blimp doesn&rsquo;t charge a platform fee for organisers.
                  Only a transaction fee is deducted from each donation. This is
                  possible through optional donor tips to support The Blimp.
                </p>
              </div>

              {/* 
              <RangeSlider
                className="single-thumb"
                defaultValue={[0, 50]}
                thumbsDisabled={[true, false]}
                rangeSlideDisabled={true}
              /> */}

              <div
                style={{
                  position: "relative",
                  marginBlock: "2rem",
                }}
              >
                {/* Tooltip */}
                <div
                  style={{
                    position: "absolute",
                    top: "-3.2rem",
                    left: `clamp(0px, calc(${(value[1] / 50) * 100}% - 1.5rem), calc(100% - 3.8rem))`,
                    background: "black",
                    color: "white",
                    padding: "0.4rem 0.8rem",
                    borderRadius: "0.6rem",
                    fontSize: "1.2rem",
                    pointerEvents: "none",
                    transition: "left 0s linear",
                  }}
                >
                  {value[1]}%
                </div>

                {/* Slider */}
                <RangeSlider
                  className="single-thumb"
                  defaultValue={[0, 8]}
                  value={value}
                  onInput={(newValue) => {
                    setValue(newValue);
                    setCustomTip("");
                  }}
                  thumbsDisabled={[true, false]}
                  rangeSlideDisabled={true}
                  min={0}
                  max={50}
                />
              </div>

              <button
                onClick={() => {
                  setOpenCustomTipInput((prev) => !prev);

                  if (openCustomTipInput) {
                    setCustomTip("");
                  }
                }}
              >
                {openCustomTipInput
                  ? "Remove custom tip"
                  : "Enter custom tip"}
              </button>

              {openCustomTipInput && (
                <input
                  placeholder="Enter custom input"
                  className={style.custom_input}
                  type="text"
                  inputMode="decimal"
                  value={customTip}
                  onChange={handleCustomTipChange}
                />
              )}

              <div className={style.tip_container}>
                {tipAmount ? (
                  <p
                    style={{
                      fontWeight: "600",
                      textAlign: "center",
                      fontSize: "1.6rem",
                      width: "100%",
                    }}
                  >
                    Thank you for your generosity!
                  </p>
                ) : (
                  <>
                    <p>
                      Are you able to add a tip? Tips keep Blimp running, so
                      people like Marjolijn can get the help they need.
                    </p>

                    <div>
                      <div>
                        <div
                          onClick={() => {
                            setValue([0, 1.5]);
                            setCustomTip("");
                          }}
                          style={{
                            cursor: "pointer",
                            backgroundColor:
                              tipPercentage === 1.5
                                ? "var(--btn-base-color)"
                                : "transparent",
                          }}
                        >
                          <p>1.5%</p>
                        </div>

                        <div
                          onClick={() => {
                            setValue([0, 3]);
                            setCustomTip("");
                          }}
                          style={{
                            cursor: "pointer",
                            backgroundColor:
                              tipPercentage === 3
                                ? "var(--btn-base-color)"
                                : "transparent",
                          }}
                        >
                          <p>3%</p>
                        </div>

                        <div
                          onClick={() => {
                            setValue([0, 5]);
                            setCustomTip("");
                          }}
                          style={{
                            cursor: "pointer",
                            backgroundColor:
                              tipPercentage === 5
                                ? "var(--btn-base-color)"
                                : "transparent",
                          }}
                        >
                          <p>5%</p>
                        </div>
                      </div>

                      <p>
                        Your tip: {formatCurrency(tipAmount)}
                      </p>
                    </div>
                  </>
                )}

                {tipAmount > 0 && (
                  <div className={style.selectedTip}>
                    <p>Your tip</p>
                    <p>{formatCurrency(tipAmount)}</p>
                  </div>
                )}
              </div>

              <div className={style.donation_header}>
                <div>
                  <Switch
                    width={40}
                    height={20}
                    handleDiameter={14}
                    offColor="#97A5B4"
                    onColor="#0A84FF"
                    checked={donationCheck}
                    disabled={selectedTab === "Monthly"}
                    onChange={() => {
                      if (selectedTab !== "Monthly") {
                        setDonationCheck((prev) => !prev);
                      }
                    }}
                  />

                  <p>
                    Donate Anonymously{" "}
                    {selectedTab === "Monthly" && (
                      <span style={{ fontSize: "1.2rem", color: "#e63946", marginLeft: "0.5rem" }}>
                        (Disabled for monthly)
                      </span>
                    )}
                  </p>
                </div>

                <p>
                  {selectedTab === "Monthly"
                    ? "Anonymous donations are not allowed for monthly recurring subscriptions. Personal details are required."
                    : "Turn on to keep your identity private on the fundraiser"}
                </p>
              </div>

              <div className={style.personal_info_container}>
                <p>Personal Information</p>

                <div>
                  <label>First Name</label>

                  <input
                    ref={firstNameRef}
                    type="text"
                    placeholder="Enter your first name"
                    value={firstname}
                    onChange={(e) => {
                      setFirstname(e.target.value);

                      if (firstnameError) {
                        setFirstnameError("");
                      }
                    }}
                  />

                  {firstnameError && (
                    <p className="input-error-message">
                      {firstnameError}
                    </p>
                  )}
                </div>

                <div>
                  <label>Last Name</label>

                  <input
                    ref={lastNameRef}
                    type="text"
                    placeholder="Enter your last name"
                    value={lastname}
                    onChange={(e) => {
                      setLastname(e.target.value);

                      if (lastnameError) {
                        setLastnameError("");
                      }
                    }}
                  />

                  {lastnameError && (
                    <p className="input-error-message">
                      {lastnameError}
                    </p>
                  )}
                </div>

                <div>
                  <label>Email ID</label>

                  <input
                    ref={emailRef}
                    type="text"
                    placeholder="Enter your email ID"
                    value={personalEmail}
                    onChange={(e) => {
                      setPersonalEmail(e.target.value);

                      if (personalEmailError) {
                        setPersonalEmailError("");
                      }
                    }}
                  />

                  {personalEmailError && (
                    <p className="input-error-message">
                      {personalEmailError}
                    </p>
                  )}
                </div>
              </div>

              <div className={style.your_donation_container}>
                <p>Your donation</p>

                <div>
                  <p>Your donation</p>
                  <p>{formatCurrency(donationAmount)}</p>
                </div>

                <div>
                  <p>Blimp tip</p>
                  <p>{formatCurrency(tipAmount)}</p>
                </div>

                <div className={style.distributionBreakdown}>
                  <p className={style.distributionTitle}>Estimated distribution</p>
                  <div>
                    <span>Amount charged to you</span>
                    <span>{formatCurrency(totalAmount)}</span>
                  </div>
                  <div>
                    <span>Optional Blimp tip (not paid to campaign)</span>
                    <span>−{formatCurrency(blimpTipAmount)}</span>
                  </div>
                  <div>
                    <span>Razorpay processing fee</span>
                    <span>Deducted from campaign settlement</span>
                  </div>
                  <div className={style.estimatedNetRow}>
                    <span>Campaigner receives</span>
                    <span>{formatCurrency(campaignAmount)} less Razorpay fee</span>
                  </div>
                  <p className={style.distributionNote}>
                    Razorpay's actual fee (including any applicable tax) depends
                    on the payment method and Blimp's Razorpay account pricing.
                    The backend records the actual fee after payment; it is not
                    charged on top of your total. The campaign payout is calculated
                    as total amount − Blimp tip − Razorpay fee.
                  </p>
                </div>

                <div className={style.separator} />

                <div>
                  <p>Total due today</p>
                  <p>{formatCurrency(totalAmount)}</p>
                </div>

                <p>
                  Your total amount will be charged in{" "}
                  <strong>
                    {currencyCode} ({formatCurrency(totalAmount)})
                  </strong>{" "}
                  and processed securely through <strong>Razorpay</strong>.
                  International transaction and conversion fees may apply based
                  on your payment method.
                </p>
              </div>

              <div className={style.razorpayBox}>
                <div className={style.razorpayHeader}>
                  <div className={style.razorpayBrand}>
                    <span className={style.razorpayPowered}>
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
                      Payments processed &amp; secured by
                    </span>
                    <img
                      src={razorpayLogo}
                      alt="Razorpay"
                      className={style.razorpayLogoImg}
                    />
                  </div>
                </div>

                <p className={style.razorpayDescription}>
                  {selectedTab === "Monthly" ? (
                    <>
                      Your recurring monthly support of{" "}
                      <strong>{formatCurrency(totalAmount)}/month</strong> is
                      handled via <strong>Razorpay Subscriptions</strong> (UPI
                      AutoPay / Card e-Mandate). You can pause or cancel anytime
                      from{" "}
                      <button
                        type="button"
                        className={style.inlinePolicyBtn}
                        onClick={() => navigate("/manage-subscription")}
                      >
                        Manage Subscriptions
                      </button>
                      .
                    </>
                  ) : (
                    <>
                      Your one-time contribution of{" "}
                      <strong>{formatCurrency(totalAmount)}</strong> is handled
                      through the official encrypted{" "}
                      <strong>Razorpay Checkout</strong> gateway on behalf of
                      The Blimp Foundation.
                    </>
                  )}
                </p>

                <div className={style.paymentLogosRow}>
                  <span className={style.paymentChip} title="Google Pay">
                    <SiGooglepay className={style.gpayIcon} />
                    <span>GPay</span>
                  </span>
                  <span className={style.paymentChip} title="PhonePe">
                    <SiPhonepe className={style.phonepeIcon} />
                    <span>PhonePe</span>
                  </span>
                  <span className={style.paymentChip} title="Paytm">
                    <SiPaytm className={style.paytmIcon} />
                    <span>Paytm</span>
                  </span>
                  <span className={style.paymentChip} title="Visa">
                    <SiVisa className={style.visaIcon} />
                    <span>Visa</span>
                  </span>
                  <span className={style.paymentChip} title="Mastercard">
                    <SiMastercard className={style.mastercardIcon} />
                    <span>Mastercard</span>
                  </span>
                  <span className={style.paymentChip} title="American Express">
                    <SiAmericanexpress className={style.amexIcon} />
                    <span>American Express</span>
                  </span>
                  <span className={style.paymentChip}>
                    <span>RuPay • UPI • NetBanking</span>
                  </span>
                </div>
              </div>

              <div className={style.consentBox}>
                <label className={style.consentLabel}>
                  <input
                    ref={consentRef}
                    type="checkbox"
                    checked={paymentConsent}
                    onChange={(e) => {
                      setPaymentConsent(e.target.checked);
                      if (e.target.checked && paymentConsentError) {
                        setPaymentConsentError("");
                      }
                    }}
                  />
                  <span>
                    {selectedTab === "Monthly" ? (
                      <>
                        I authorize <strong>Razorpay</strong> to process a
                        recurring charge of{" "}
                        <strong>{formatCurrency(totalAmount)}/month</strong> on
                        behalf of The Blimp Foundation until cancelled, and I
                        agree to the{" "}
                      </>
                    ) : (
                      <>
                        I acknowledge that this one-time payment of{" "}
                        <strong>{formatCurrency(totalAmount)}</strong> is
                        processed by <strong>Razorpay</strong> on behalf of The
                        Blimp Foundation, and I agree to the{" "}
                      </>
                    )}
                    <button
                      type="button"
                      className={style.inlinePolicyBtn}
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("open-privacy-policy", {
                            detail: { type: "terms" },
                          })
                        )
                      }
                    >
                      Terms of Service
                    </button>{" "}
                    and{" "}
                    <button
                      type="button"
                      className={style.inlinePolicyBtn}
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("open-privacy-policy", {
                            detail: { type: "privacy" },
                          })
                        )
                      }
                    >
                      Privacy Policy
                    </button>
                    .
                  </span>
                </label>

                {paymentConsentError && (
                  <p className="input-error-message">{paymentConsentError}</p>
                )}
              </div>

              <button
                className={`${style.donate_btn} glossy-btn`}
                onClick={handleDonate}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                {selectedTab === "Monthly"
                  ? `Subscribe ${formatCurrency(totalAmount)}/mo via Razorpay`
                  : `Donate ${formatCurrency(totalAmount)} via Razorpay`}
              </button>
              <p className={style.donateCaption}>
                Clicking above opens Razorpay&apos;s encrypted checkout window.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CheckOutPage;