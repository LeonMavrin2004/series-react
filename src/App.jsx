import Header from "./components/Header.jsx";
import { platform, series } from "./data/series.js";
import SeriesCard from "./components/SeriesCard.jsx";


function App() {
  return(
    <>
      <Header platform={platform} series={series} />
      <SeriesCard title={series[4].title} genre={series[4].genre} startYear={series[4].startYear} creator={series[4].creator.name} ended={series[4].ended} nextYear={series[4].nextSeason?.year} seasons={series[4].seasons} />
    </>
    
  )
}

export default App;