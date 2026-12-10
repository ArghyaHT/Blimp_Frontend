import React, { useCallback, useEffect, useState } from "react";
import styles from "./StoppedCampaigns.module.css";
import ProgressBar from "../../../components/ProgressBar/ProgressBar";
import CampaignWithdraw from "../../../components/CampaignWithdraw/CampaignWithdraw";
import { useNavigate } from "react-router-dom";
import api from "../../../api/api";
import { useAuth } from "../../../context/AuthContext";
import { Skeleton } from "@mui/material";
import toast from "react-hot-toast";
import { toastStyle } from "../../../utils/toastStyles";

const StoppedCampaigns = () => {
  const { userId } = useAuth();
  const navigate = useNavigate();

  const [stoppedCampaigns, setStoppedCampaigns] = useState({
    loading: false,
    error: null,
    data: [],
  });

  const fetchStoppedCampaigns = useCallback(async () => {
    setStoppedCampaigns((previous) => ({
      ...previous,
      loading: true,
      error: null,
    }));
    try {
      const { data } = await api.post("/get-stopped-campaigns", {
        userId,
      });
      if (data?.code === 200) {
        const rawCampaigns =
          data?.data?.stoppedCampaigns ||
          data?.data?.campaigns ||
          (Array.isArray(data?.data) ? data.data : []);
        setStoppedCampaigns({ loading: false, error: null, data: rawCampaigns });
      } else {
        setStoppedCampaigns({
          loading: false,
          error: data?.message || "Failed to fetch stopped campaigns",
          data: [],
        });
      }
    } catch (error) {
      if (error?.response?.status === 401) {
        localStorage.removeItem("usersignin");
        localStorage.removeItem("userId");
        toast.error("Your session has expired. Please sign in again.", {
          style: toastStyle,
        });
        navigate("/login-signup");
        return;
      }
      setStoppedCampaigns({
        loading: false,
        error: error?.response?.data?.message || error.message,
        data: [],
      });
    }
  }, [userId]);

  useEffect(() => {
    if (userId) {
      fetchStoppedCampaigns();
    }
  }, [userId, navigate]);

  return stoppedCampaigns?.loading ? (
    <>
      {[0, 1].map((item) => (
        <Skeleton
          key={item}
          variant="rectangular"
          height={"25rem"}
          sx={{
            width: "100%",
            marginBottom: "2rem",
            borderRadius: "1rem",
          }}
        />
      ))}
    </>
  ) : stoppedCampaigns?.data?.length > 0 ? (
    <>
      {stoppedCampaigns.data.map((item) => {
        return (
          <div className={styles.campaignCard} key={item.id}>
            <div>
              <h2>{item?.campaign_name}</h2>
              <p>Stopped</p>
            </div>
            <div className={styles.donationContainer}>
              <p>
                Published by: <b>{item?.name || item?.campaigns?.fullname}</b>
              </p>

              <ProgressBar
                raisedAmount={item?.raisedAmount || 0}
                targetAmount={item?.target_amount || item?.targetAmount || 0}
                percentageAchieved={item?.percentageAchieved || 0}
                donationCount={item?.donationInfo?.length || 0}
                currency={item?.country?.currency || ""}
                symbol={item?.country?.symbol || ""}
              />
            </div>

            <CampaignWithdraw
              campaign={item}
              inputIdPrefix="stopped-withdraw"
              onWithdrawSuccess={fetchStoppedCampaigns}
            />

            <div className={styles.actionContainer}>
              <button
                className={styles.viewBtn}
                onClick={() => {
                  window.scrollTo(0, 0);
                  navigate("/cause", {
                    state: item,
                  });
                }}
              >
                View Campaign
              </button>

              <button
                className={styles.relaunchBtn}
                onClick={() => {
                  window.scrollTo(0, 0);
                  navigate("/edit-campaign", {
                    state: { edit_campaign_item: item, isRelaunch: true },
                  });
                }}
              >
                Relaunch Campaign
              </button>
            </div>
          </div>
        );
      })}
    </>
  ) : (
    <div className={styles.noStoppedCampaigns}>
      <div>
        <h1>No Stopped Campaigns</h1>
        <p>You don't have any stopped or ended campaigns at the moment.</p>
      </div>
    </div>
  );
};

export default StoppedCampaigns;
