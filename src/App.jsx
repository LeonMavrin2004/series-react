import Header from "./components/Header.jsx";
import { platform, series } from "./data/series.js";
import SeriesList from "./components/SeriesList.jsx";

function App() {
  return(
    <>
      <Header platform={platform} series={series} />
      <SeriesList series={series}/>    
      
    </>
    
  )
}

export default App;