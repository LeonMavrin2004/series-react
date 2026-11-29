import Header from "./components/Header.jsx";
import { platform, series } from "./data/series.js";
import SeriesList from "./components/SeriesList.jsx";
import { useState } from "react";

function App() {

  const [onlyOngoing, setOnlyOngoing] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);
  
  let displayedSeries = [...series];

  if (onlyOngoing) {
    displayedSeries = displayedSeries.filter(s => s.ended === false);
  }
  if (sortByYear) {
    displayedSeries.sort((a, b) => a.startYear - b.startYear);
  }


  return(
    <>
      <Header platform={platform} series={displayedSeries} />
      <div className="toolbar">

        <button
          className={onlyOngoing ? "btn btn-active" : "btn"}
          onClick={() => setOnlyOngoing(prev => !prev)}
        >
          רק סדרות משודרות
        </button>

        <button
          className={sortByYear ? "btn btn-active" : "btn"}
          onClick={() => setSortByYear(prev => !prev)}
        >
          מיון לפי שנה
        </button>

      </div>
      <SeriesList series={displayedSeries} />
      
    </>
    
  )
}

export default App;