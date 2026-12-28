import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import "./readings.css";
import Readings from "./Readings.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Readings />
  </StrictMode>
);
