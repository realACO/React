import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  //strictmode is a special tag for additional features and check
  <StrictMode>
    <App />
  </StrictMode>,
);
