import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AddIcon, FaqCrossIcon } from "../../icons";
import { FAQ_ITEMS } from "./faqData";
import style from "./FAQ.module.css";

const FAQ = () => {
  const [selectedFaqId, setSelectedFaqId] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className={style.faqMain}>
      <section className={style.questionContainer}>
        <div className={style.faqInner}>
          <div className={style.faqHeader}>
            <h1>Frequently Asked Questions</h1>
            <p>
              Find quick answers about starting campaigns, donating, fees,
              exchange rates, and withdrawing funds.
            </p>
          </div>

          <div className={style.faqListWrapper}>
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = selectedFaqId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={isOpen ? style.openFaqItem : style.closeFaqItem}
                  style={
                    !isOpen
                      ? {
                          borderBottom:
                            FAQ_ITEMS.length - 1 === index
                              ? "none"
                              : "0.1rem solid var(--text-primary)",
                        }
                      : undefined
                  }
                  onClick={() =>
                    setSelectedFaqId((prev) =>
                      prev === item.id ? null : item.id
                    )
                  }
                >
                  {isOpen ? (
                    <>
                      <div className={style.openFaqContent}>
                        <h2>{item.question}</h2>
                        <div className={style.openFaqBlocks}>
                          {item.blocks.map((block, bIdx) =>
                            block.type === "p" ? (
                              <p key={bIdx}>{block.text}</p>
                            ) : (
                              <ul key={bIdx} className={style.faqBulletList}>
                                {block.items.map((li, lIdx) => (
                                  <li key={lIdx}>{li}</li>
                                ))}
                              </ul>
                            )
                          )}
                        </div>
                      </div>
                      <div className={style.openFaqIcon}>
                        <FaqCrossIcon size="1.4rem" color="#fff" />
                      </div>
                    </>
                  ) : (
                    <>
                      <h2>{item.question}</h2>
                      <div className={style.closeFaqIcon}>
                        <AddIcon size="1.4rem" />
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          <div className={style.contactCtaCard}>
            <div>
              <h3>Still have questions?</h3>
              <p>
                Our support team is happy to help with campaigns, donations, or
                payouts.
              </p>
            </div>
            <Link to="/contact-us" className="glossy-btn">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FAQ;
