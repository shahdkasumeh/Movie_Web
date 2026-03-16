import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";
import GlobalApi from "./context/GlobalApi.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <GlobalApi>
        <App />
      </GlobalApi>
    </Router>
  </StrictMode>,
);
