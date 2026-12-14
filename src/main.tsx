import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Snowfall from "react-snowfall";
import HolidayDecorations from "./components/HolidayDecorations";
import snowFlake from "./assets/images/snowFlakes.svg";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <HolidayDecorations />
    <div className="falling-snowflakes" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => (
        <img
          key={index}
          src={snowFlake}
          className="falling-snowflake"
          style={
            {
              "--flake-left": `${(index * 37 + 7) % 100}%`,
              "--flake-duration": `${8 + (index % 7)}s`,
              "--flake-delay": `${-(index % 11)}s`,
              "--flake-size": `${10 + (index % 5) * 4}px`,
              "--flake-drift": `${-35 + (index % 6) * 14}px`,
            } as React.CSSProperties
          }
          alt=""
        />
      ))}
    </div>
    <Snowfall
      color="#ffffff"
      snowflakeCount={180}
      radius={[1, 5]}
      speed={[0.5, 2]}
      wind={[-0.5, 1]}
      rotationSpeed={[-1, 1]}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  </StrictMode>,
);
