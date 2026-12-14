import React, { useEffect, useState } from "react";
import style from "./Cause.module.css";
import {
  FacebookIcon,
  InstagramIcon,
  TwitterXIcon,
  WhatsappIcon,
} from "../../icons";
import moment from "moment";

import FirstMedal from "../../assets/medal1st.png";
import SecondMedal from "../../assets/medal2nd.png";
import ThirdMedal from "../../assets/medal3rd.png";
import BlogCard from "../../components/BlogCard/BlogCard";
import ProgressBar from "../../components/ProgressBar/ProgressBar";
import { useLocation, useNavigate } from "react-router-dom";
import Skeleton from "@mui/material/Skeleton";
import api from "../../api/api";
import Pagination from "@mui/material/Pagination";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { toastStyle } from "../../utils/toastStyles";
import { showSuccessModal } from "../../utils/successModal";
import { ClipLoader } from "react-spinners";
import { convert } from "html-to-text";
import VerifiedBadge from "../../components/VerifiedBadge/VerifiedBadge";
import { isVerifiedCampaign } from "../../utils/campaignUtils";
import ImageLightbox from "../../components/ImageLightbox/ImageLightbox";

const Cause = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const location = useLocation();
  const featureItem = location.state;

  // 🚨 Redirect if featureItem is missing
  useEffect(() => {
    if (!featureItem) {
      navigate("/", { replace: true }); // always go to homepage
    }
  }, [featureItem, navigate]);

  const [featureItemDetail, setFeatureItemDetail] = useState({
    loading: false,
    error: null,
    data: {},
  });

  const [totalSupporters, setTotalSupporters] = useState({
    loading: false,
    error: null,
    data: {},
  });

  const [latestArticles, setLatestArticles] = useState({
    loading: false,
    error: null,
    data: {},
  });

  const [lightboxIndex, setLightboxIndex] = useState(null);

  const [pageNo, setPageNo] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (featureItem?.id) {
      const fetchCampaignDetails = async () => {
        try {
          setFeatureItemDetail((prev) => ({
            ...prev,
            loading: true,
            error: null,
          }));
          const { data } = await api.post("/view-campaign-history", {
            id: featureItem.id,
          });
          if (data.code === 200) {
            setFeatureItemDetail({ loading: false, error: null, data });
          } else if (data.code === 400) {
            setFeatureItemDetail({
              loading: false,
              error: data.message,
              data: {},
            });
          }
        } catch (error) {
          setFeatureItemDetail({
            loading: false,
            error: error.message,
            data: {},
          });
        }
      };

      const fetchTotalSupporters = async () => {
        try {
          setTotalSupporters((prev) => ({
            ...prev,
            loading: true,
            error: null,
          }));
          const { data } = await api.post("/total-supporters", {
            id: featureItem.id,
            limit: 10,
            page: pageNo,
          });

          if (data.code === 200) {
            setTotalSupporters({ loading: false, error: null, data });
          } else if (data.code === 400) {
            setTotalSupporters({
              loading: false,
              error: data.message,
              data: {},
            });
          }
        } catch (error) {
          setTotalSupporters({
            loading: false,
            error: error.message,
            data: {},
          });
        }
      };

      const fetchLatestArticles = async () => {
        setLatestArticles((prev) => ({ ...prev, loading: true, error: null }));
        try {
          const { data } = await api.post("/get-latest-article");
          if (data.code === 200) {
            setLatestArticles({ loading: false, error: null, data });
          } else if (data.code === 400) {
            setLatestArticles({
              loading: false,
              error: data.message,
              data: {},
            });
          }
        } catch (error) {
          setLatestArticles({ loading: false, error: error.message, data: {} });
        }
      };

      fetchCampaignDetails();
      fetchTotalSupporters();
      fetchLatestArticles();
    }
  }, [featureItem?.id, pageNo]);

  const [stopCampaign, setStopCampaign] = useState({
    loading: false,
    error: null,
    data: {},
  });

  const stop_campaign_handler = async () => {
    const campaign_data = {
      user_id: user.id,
      campaign_id: featureItemDetail?.data?.data?.id,
    };

    try {
      setStopCampaign((prev) => ({ ...prev, loading: true, error: null }));

      const { data } = await api.post("/stop-campaign", campaign_data);
      if (data.code === 200) {
        showSuccessModal(data.message);
        setStopCampaign({ loading: false, error: null, data });
        navigate("/account/active-campaigns");
      } else {
        toast.error(data.message, { duration: 3000, style: toastStyle });
        setStopCampaign({ loading: false, error: data.message, data: {} });
      }
    } catch (error) {
      setStopCampaign((prev) => ({ ...prev, error: error.message }));
    } finally {
      setStopCampaign((prev) => ({ ...prev, loading: false }));
    }
  };

  const options = {
    // wordwrap: 130,
    wordwrap: false,
    selectors: [
      { selector: "h1", format: "block" },
      { selector: "p", format: "block" },
    ],
    // ...
  };

  const getCampaignDescription = () => {
    const raw =
      featureItemDetail?.data?.data?.description ??
      featureItemDetail?.data?.data?.campaign_details ??
      featureItemDetail?.data?.data?.rasing_funds_decription ??
      featureItem?.description ??
      featureItem?.campaign_details ??
      "";

    if (!raw) return "";

    let cleaned = raw;
    if (typeof cleaned === "string") {
      cleaned = cleaned.trim();
      if (
        (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
        (cleaned.startsWith("'") && cleaned.endsWith("'"))
      ) {
        try {
          cleaned = JSON.parse(cleaned);
        } catch (e) {
          cleaned = cleaned.slice(1, -1);
        }
      }
      if (typeof cleaned === "string") {
        cleaned = cleaned.replace(/\\n/g, "\n").replace(/\\"/g, '"');
      }
    }
    return typeof cleaned === "string" ? cleaned : "";
  };

  const campaignDescription = getCampaignDescription();
  const isHtmlDescription =
    typeof campaignDescription === "string" &&
    /<[a-z][\s\S]*>/i.test(campaignDescription);

  return (
    <main>
      <section className={style.featureDetailContainer}>
        <div>
          {featureItemDetail?.loading ? (
            <Skeleton
              variant="rectangular"
              width={"100%"}
              height={"4rem"}
              // sx={{ bgcolor: "black" }}
            />
          ) : (
            <h2 className={style.campaignHeading}>{featureItemDetail?.data?.data?.campaign_name}</h2>
          )}

          {featureItemDetail?.loading ? (
            <Skeleton variant="rectangular" width={"100%"} height={"56rem"} />
          ) : (
            <div className={style.mainBannerWrapper}>
              <img src={featureItemDetail?.data?.data?.banner_image} alt="" />
              {isVerifiedCampaign(featureItemDetail?.data?.data || featureItem) && <VerifiedBadge />}
            </div>
          )}

          <div className={style.donationContainer}>
            {featureItemDetail?.loading ? (
              <Skeleton
                variant="rectangular"
                width={"100%"}
                height={"4rem"}
                // sx={{ bgcolor: "black" }}
              />
            ) : (
              <p>
                Published by:{" "}
                <b>{featureItemDetail?.data?.data?.campaigns?.fullname}</b>
              </p>
            )}

            {featureItemDetail?.loading ? (
              <Skeleton
                variant="rectangular"
                width={"100%"}
                height={"10rem"}
                // sx={{ bgcolor: "black" }}
              />
            ) : (
              <>
                <ProgressBar
                  raisedAmount={featureItemDetail?.data?.data?.raisedAmount}
                  targetAmount={featureItemDetail?.data?.data?.targetAmount}
                  percentageAchieved={
                    featureItemDetail?.data?.data?.percentageAchieved
                  }
                  donationCount={
                    featureItemDetail?.data?.data?.donationInfo?.length
                  }
                  currency={featureItemDetail?.data?.data?.country?.currency}
                  symbol={featureItemDetail?.data?.data?.country?.symbol}
                />

                <div className={style.linkContainer}>
                  <div>
                    {/* <button>
                      <InstagramIcon />
                    </button> */}
                    {/* <button>
                      <FacebookIcon />
                    </button>
                    <button>
                      <TwitterXIcon />
                    </button>
                    <button>
                      <WhatsappIcon />
                    </button> */}
                  </div>

                  {!featureItemDetail?.loading &&
                    featureItemDetail?.data?.data &&
                    Object.keys(featureItemDetail.data.data).length > 0 && (
                      <div>
                        <button
                          className="btn-3d"
                          onClick={() =>
                            navigate("/edit-campaign", {
                              state: {
                                edit_campaign_item: featureItemDetail.data.data,
                              },
                            })
                          }
                        >
                          Edit Campaign
                        </button>

                        <button
                          className="btn-3d"
                          onClick={() =>
                            navigate("/edit-campaign", {
                              state: {
                                edit_campaign_item: featureItemDetail.data.data,
                                isRelaunch: true,
                              },
                            })
                          }
                        >
                          Relaunch Campaign
                        </button>

                        <button
                          className="btn-3d"
                          onClick={stop_campaign_handler}
                        >
                          {stopCampaign.loading ? (
                            <ClipLoader
                              size="3rem"
                              aria-label="Loading Spinner"
                              data-testid="loader"
                              color="#fff"
                            />
                          ) : (
                            "End Campaign"
                          )}
                        </button>
                      </div>
                    )}
                </div>
              </>
            )}
          </div>

          <div>
            {featureItemDetail?.loading ? (
              <Skeleton
                variant="rectangular"
                width={"100%"}
                height={"10rem"}
                // sx={{ bgcolor: "black" }}
              />
            ) : (
              <>
                <h2>Campaign Details</h2>
                <p>
                  {featureItemDetail?.data?.data?.categories?.name} |{" "}
                  {featureItemDetail?.data?.data?.country?.name}
                </p>
              </>
            )}
          </div>

          <div>
            {featureItemDetail?.loading ? (
              <Skeleton
                variant="rectangular"
                width={"100%"}
                height={"10rem"}
                // sx={{ bgcolor: "black" }}
              />
            ) : (
              <>
                <h2>Raising fund description</h2>
                {isHtmlDescription ? (
                  <div
                    className={style.descriptionHtmlContent}
                    dangerouslySetInnerHTML={{ __html: campaignDescription }}
                  />
                ) : (
                  <p style={{ whiteSpace: "pre-wrap" }}>
                    {campaignDescription
                      ? convert(campaignDescription, options) || campaignDescription
                      : "No description provided."}
                  </p>
                )}
              </>
            )}
          </div>

          <div className={style.addGalleryContainer}>
            {featureItemDetail?.loading ? (
              <Skeleton
                variant="rectangular"
                width={"100%"}
                height={"15rem"}
                // sx={{ bgcolor: "black" }}
              />
            ) : (
              featureItemDetail?.data?.data?.campaignsImages?.map(
                (item, index) => {
                  return (
                    <img
                      key={item.id || index}
                      src={item.image}
                      alt={`Campaign gallery image ${index + 1}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => setLightboxIndex(index)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setLightboxIndex(index);
                        }
                      }}
                    />
                  );
                }
              )
            )}
          </div>

          <div className={style.addsContainer}>
            <h2>Run Ads / Causes section</h2>
          </div>

          {totalSupporters?.data?.data?.campaign?.donationInfo?.length > 0 && (
            <div className={style.supporterContainer}>
              <h2>
                Supporters(
                {totalSupporters?.data?.data?.campaign?.donationInfo.length})
              </h2>
              <div>
                {totalSupporters?.data?.data?.campaign?.donationInfo?.map(
                  (item, index) => {
                    return (
                      <div key={item.id} className={style.supporterItem}>
                        <div>
                          {index === 0 ? (
                            <img src={FirstMedal} alt="" />
                          ) : index === 1 ? (
                            <img src={SecondMedal} alt="" />
                          ) : index === 2 ? (
                            <img src={ThirdMedal} alt="" />
                          ) : (
                            <span></span>
                          )}

                          <div>
                            <h2>
                              {item.is_anonymous
                                ? "A"
                                : `${item?.first_name?.slice(
                                    0,
                                    1
                                  )}${item?.last_name?.slice(0, 1)}`}
                            </h2>
                          </div>
                        </div>

                        <div>
                          <h3>
                            {item.is_anonymous
                              ? "anonymous"
                              : `${item.first_name} ${item.last_name}`}
                          </h3>
                          {index === 0 ? (
                            <p>Top Contributor</p>
                          ) : index === 1 ? (
                            <p>Top Contributor</p>
                          ) : index === 2 ? (
                            <p>Top Contributor</p>
                          ) : (
                            <span />
                          )}
                        </div>

                        <div>
                          <h3>$ {item.total_amount}</h3>
                          <p>{moment(item?.createdAt).fromNow()}</p>
                        </div>
                      </div>
                    );
                  }
                )}

                <div className={style.supporterPaginationContainer}>
                  <Pagination
                    count={10}
                    size="large"
                    sx={{
                      "& .MuiPaginationItem-page": {
                        fontSize: "1.4rem",
                      },
                    }}
                    value={pageNo}
                    onChange={(event, value) => {
                      setPageNo(value);
                      window.scrollTo(0, 0);
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={style.blogsContainer}>
        <div>
          <div>
            <h2>latest news and blog</h2>
            <button
              onClick={() => {
                navigate("/news-blog");
              }}
            >
              <span>MORE NEWS</span>
            </button>
          </div>

          <div className={style.blogCardContainer}>
            {latestArticles?.loading
              ? [0, 1, 2, 3, 4, 5].map((item) => {
                  return (
                    <Skeleton
                      key={item}
                      variant="rectangular"
                      height={"30rem"}
                      sx={{
                        width: {
                          xs: "100%", // mobile
                          sm: "48%", // tablet
                          md: "32%", // desktop
                        },
                      }}
                    />
                  );
                })
              : latestArticles?.data?.data?.nextArticles
                  ?.slice(0, 3)
                  ?.map((item, index) => {
                    return (
                      <BlogCard
                        index={index}
                        key={item.id}
                        articleItem={item}
                      />
                    );
                  })}
          </div>

          <button>MORE CAUSES</button>
        </div>
      </section>

      <ImageLightbox
        images={featureItemDetail?.data?.data?.campaignsImages || []}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
};

export default Cause;
