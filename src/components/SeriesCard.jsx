import { useState } from "react";
import SeasonList from "./SeasonList";


function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }) {
  
  const [isSaved, setIsSaved] = useState(false);
  const [showEpisodes, setShowEpisodes] = useState(false);

  return (
    <article className={isSaved ? "series-card series-card--saved" : "series-card"}>
      <div className="series-card__top">
        <h2 className="series-card__title">{title}</h2>

        <span className="badge badge--ended">
          {ended ? "הסתיימה" : "לא הסתיימה"}
        </span>

      </div>

      <p className="series-card__meta">
        {genre} · {startYear} · {creator}
      </p>

      <p className="series-card__meta">
        {seasons.length} עונות
      </p>

      <div className="series-card__actions">
        <button
          className="btn"
          onClick={() => setIsSaved(prev => !prev)}
        >
          {isSaved ? "★ שמורה" : "☆ לשמור"}
        </button>

        <button
          className="btn"
          onClick={() => setShowEpisodes(prev => !prev)}
        >
          {showEpisodes ? "הסתר פרקים" : "הצג פרקים"}
        </button>

      </div>

      {showEpisodes && <SeasonList seasons={seasons} />}


    </article>
  );
}

export default SeriesCard;