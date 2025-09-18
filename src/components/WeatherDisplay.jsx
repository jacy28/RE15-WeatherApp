import { useContext } from "react";
import { TempUnitContext } from "../context/TempUnitContext";

export default function WeatherDisplay({ data }) {
  const { unit, toggleUnit } = useContext(TempUnitContext);

  if (!data) return null;

  const tempC = data.main.temp;
  const temp = unit === "C" ? tempC : (tempC * 9) / 5 + 32;
  const tempUnit = unit === "C" ? "°C" : "°F";

  return (
    <div className="border p-6 rounded shadow max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold mb-2">{data.name}, {data.sys.country}</h2>
      <p className="text-xl mb-1">Temperature: {temp.toFixed(1)} {tempUnit}</p>
      <p className="text-gray-700 mb-4">Humidity: {data.main.humidity}%</p>
      <button
        onClick={toggleUnit}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Toggle °C / °F
      </button>
    </div>
  );
}
