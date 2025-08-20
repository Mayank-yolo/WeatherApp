import { useState } from "react";
import "./App.css";
import WeatherApp from "./WeatherApp";
import bgImg from "./assets/images.jpg";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh", // ensures it fills full screen
      }}
    >
      <WeatherApp />
    </div>
  );
}

export default App;

