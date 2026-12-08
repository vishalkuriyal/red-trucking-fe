import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Snowfall from "react-snowfall";
import HolidayDecorations from "./components/HolidayDecorations";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <HolidayDecorations />
    <Snowfall
      snowflakeCount={100}
      style={{
        position: "fixed",
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  </StrictMode>,
);
