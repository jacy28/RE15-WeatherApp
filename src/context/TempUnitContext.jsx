import { createContext, useState } from "react";

export const TempUnitContext = createContext();

export const TempUnitProvider = ({ children }) => {
  const [unit, setUnit] = useState("C"); // "C" for Celsius, "F" for Fahrenheit

  const toggleUnit = () => {
    setUnit((prev) => (prev === "C" ? "F" : "C"));
  };

  return (
    <TempUnitContext.Provider value={{ unit, toggleUnit }}>
      {children}
    </TempUnitContext.Provider>
  );
};
