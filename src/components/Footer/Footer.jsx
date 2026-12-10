import React, { useEffect, useState } from "react";
import styles from "./Footer.module.css";
import blimpLogo from "../../assets/BlimpLogo1.png";
import { FacebookIcon, InstagramIcon, TwitterXIcon } from "../../icons";
import toast from "react-hot-toast";
import { toastStyle } from "../../utils/toastStyles";
import { showSuccessModal } from "../../utils/successModal";
import api from "../../api/api";
import { ClipLoader } from "react-spinners";
import { useAuth } from "../../context/AuthContext";

const Footer = () => {
  const { user, isAuthenticated } = useAuth();
  const [isSubscribed, setIsSubscribed] = useState(false);

  const menus = [
    {
      name: "How it Works",
      link: "/works",
    },
    {
      name: "Team",
      link: "/aboutus",
    },
    {
      name: "Privacy Policy",
      link: "#",
    },
    {
      name: "FAQ",
      link: "/contact-us",
    },
    {
      name: "Terms & Conditions",
      link: "#",
    },
  ];

  const [subscribeEmail, setSubscribeEmail] = useState("");

  const [subscribeNewsLetters, setSubscribeNewsLetters] = useState({
    loading: false,
    error: null,
    data: {},
  });

  useEffect(() => {
    if (user?.email) {
      const storedSub = localStorage.getItem(`subscribed_${user.email}`);
      if (
        user?.is_subscribed ||
        user?.isSubscribed ||
        user?.newsletter_subscribed ||
        storedSub === "true"
      ) {
        setIsSubscribed(true);
      } else {
        setSubscribeEmail(user.email);
      }
    }
  }, [user]);

  const handleSubscribe = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!subscribeEmail) {
      toast.error("Please enter an email", {
        duration: 3000,
        style: toastStyle,
      });
      return;
    } else if (!emailRegex.test(subscribeEmail)) {
      toast.error("Please enter a valid email", {
        duration: 3000,
        style: toastStyle,
      });
      return;
    }

    try {
      setSubscribeNewsLetters((prev) => ({
        ...prev,
        loading: true,
        error: null,
      }));

      const { data } = await api.post("/subscribeNewsLetters", {
        email: subscribeEmail,
      });

      if (data?.code === 400) {
        if (data?.message?.toLowerCase().includes("already")) {
          const emailKey = user?.email || subscribeEmail;
          if (emailKey) {
            localStorage.setItem(`subscribed_${emailKey}`, "true");
          }
          setIsSubscribed(true);
        }
        setSubscribeNewsLetters({
          loading: false,
          error: data.message,
          data: {},
        });
        toast.error(data.message, { duration: 3000, style: toastStyle });
        return;
      }

      setSubscribeNewsLetters({ loading: false, error: null, data });

      showSuccessModal(data.message || "Subscribed successfully!");
      const emailKey = user?.email || subscribeEmail;
      if (emailKey) {
        localStorage.setItem(`subscribed_${emailKey}`, "true");
      }
      setIsSubscribed(true);
      setSubscribeEmail("");
    } catch (error) {
      setSubscribeNewsLetters({
        loading: false,
        error: error.message,
        data: {},
      });
    }
  };

  return (
    <>
      <footer className={styles.footer}>
        <div>
          <div>
            <div>
              <h2>
                One email. One story. Every week. Sign up for the Blimp
                newsletter.
              </h2>
              <div>
                {isSubscribed ? (
                  <p className={styles.alreadySubscribedText}>Already Subscribed</p>
                ) : (
                  <>
                    <input
                      type="text"
                      placeholder="Enter Email"
                      value={subscribeEmail}
                      onChange={(e) => {
                        setSubscribeEmail(e.target.value);
                      }}
                    />
                    <button
                      disabled={subscribeNewsLetters?.loading}
                      onClick={handleSubscribe}
                    >
                      {subscribeNewsLetters?.loading ? (
                        <ClipLoader
                          size={"3rem"}
                          aria-label="Loading Spinner"
                          data-testid="loader"
                          color="#fff"
                        />
                      ) : (
                        "subscribe"
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className={styles.linkContainer}>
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
              </div>

              <div>
                <p>Eng</p>
              </div>
            </div>
          </div>

          <i
            style={{
              color: "#fff",
              fontSize: "var(--font-vsmall)",
            }}
          >
            By signing up, you agree to the{" "}
            <span
              style={{ cursor: "pointer", textDecoration: "underline" }}
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("open-privacy-policy", { detail: { type: "terms" } })
                )
              }
            >
              Terms of Use
            </span>{" "}
            and{" "}
            <span
              style={{ cursor: "pointer", textDecoration: "underline" }}
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("open-privacy-policy", { detail: { type: "privacy" } })
                )
              }
            >
              Privacy Policy
            </span>{" "}
            & to receive electronic communications from BLIMP, which may include
            marketing promotions, advertisements and sponsored content.
          </i>

          <div>
            <img src={blimpLogo} alt="Blimp Company Logo" width={100} />
          </div>

          <div className={styles.menuContainer}>
            {menus.map((item) => {
              const isPrivacy = item.name.toLowerCase().includes("privacy");
              const isTerms = item.name.toLowerCase().includes("terms");
              if (isPrivacy || isTerms) {
                return (
                  <span
                    key={item.name}
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("open-privacy-policy", {
                          detail: { type: isTerms ? "terms" : "privacy" },
                        })
                      )
                    }
                  >
                    {item.name}
                  </span>
                );
              }
              return (
                <a href={item?.link} key={item.name}>
                  {item.name}
                </a>
              );
            })}
          </div>
        </div>
      </footer>
      <div className={styles.copyrightContainer}>
        <p>Copyright @ 2024. All Rights Reserved</p>
      </div>
    </>
  );
};

export default Footer;
