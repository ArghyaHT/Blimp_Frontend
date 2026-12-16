import React from "react";
import style from "./NewsCard.module.css";
import { useNavigate } from "react-router-dom";

const NewsCard = ({ articleItem, isLast = false }) => {
  const navigate = useNavigate();
  const time = articleItem?.createdAt.split("T")[1].split(".")[0];

  return (
    <div
      onClick={() => {
        window.scrollTo(0, 0);
        navigate("/news-detail", {
          state: articleItem,
        });
      }}
      style={isLast ? { borderBottom: "none" } : undefined}
      className={style.newscardItem}
    >
      <div>
        <p>{time}</p>
        <h2>{articleItem.title}</h2>
      </div>

      <img src={articleItem?.image} alt="" />
    </div>
  );
};

export default NewsCard;
