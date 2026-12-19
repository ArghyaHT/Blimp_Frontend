import React from "react";
import style from "./FeatureCard.module.css";
import { useNavigate } from "react-router-dom";
import { PlaceIcon } from "../../icons";
import ProgressBar from "../ProgressBar/ProgressBar";
import { isVerifiedCampaign, getCampaignPathSegment } from "../../utils/campaignUtils";
import VerifiedBadge from "../VerifiedBadge/VerifiedBadge";
import campaignDummy from "../../assets/campaign_dummy.jpeg";
import { getPublisher } from "../../utils/publisher";

const FeatureCard = ({ featureItem }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => {
        window.scrollTo(0, 0);
        navigate(`/campaign/${getCampaignPathSegment(featureItem)}`, {
          state: featureItem,
        });
      }}
      className={style.featureCard}
    >
      <div className={style.imageWrapper}>
        <img src={featureItem?.banner_image || campaignDummy} alt="" />
        {isVerifiedCampaign(featureItem) && <VerifiedBadge />}
      </div>
      <div>
        <h2>{featureItem?.campaign_name}</h2>
        {getPublisher(featureItem) && (
          <p className={style.publishedBy} onClick={(e) => e.stopPropagation()}>
            Created by: <strong>{getPublisher(featureItem).name}</strong>
          </p>
        )}
        <div
          className={featureItem?.country?.name ? style.countryLink : undefined}
          onClick={(e) => {
            if (!featureItem?.country?.name) return;
            e.stopPropagation();
            window.scrollTo(0, 0);
            const countrySlug = featureItem.country.name
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");
            navigate(`/country/${countrySlug}`, {
              state: { country: featureItem.country },
            });
          }}
        >
          <PlaceIcon />
          <p>{featureItem?.country?.name}</p>
        </div>

        <ProgressBar
          raisedAmount={featureItem?.raisedAmount}
          targetAmount={featureItem?.targetAmount}
          percentageAchieved={featureItem?.percentageAchieved}
          donationCount={featureItem?.donationInfo?.length}
          currency={featureItem?.country?.currency}
          symbol={featureItem?.country?.symbol}
        />

        <button className="btn-3d btn-3d--secondary">
          <span>Support</span>
        </button>
      </div>
    </div>
  );
};

export default FeatureCard;
