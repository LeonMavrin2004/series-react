function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }) {
  return (
    <article className="series-card">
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
    </article>
  );
}

export default SeriesCard;