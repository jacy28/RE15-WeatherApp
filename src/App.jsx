import { useState, useEffect } from "react";
import { TempUnitProvider } from "./context/TempUnitContext";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import Loader from "./components/Loader";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "d3a023977e70e9144a4b0b3f209f8799"; 

  useEffect(() => {
    if (!city) return;

    const fetchWeather = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        const data = await res.json();
        if (data.cod === 200) {
          setWeather(data);
        } else {
          setWeather(null);
          alert(data.message);
        }
      } catch (err) {
        console.error(err);
        alert("Error fetching weather data");
      }
      setLoading(false);
    };

    fetchWeather();
  }, [city]);

  return (
    <TempUnitProvider>
      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Weather App</h1>
        <SearchBar onSearch={setCity} />
        {loading ? <Loader /> : <WeatherDisplay data={weather} />}
      </div>
    </TempUnitProvider>
  );
}

export default App;
