import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";
import QueryProvider from "./context/QueryProvider.jsx";

import GlobalApi from "./context/GlobalApi.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <QueryProvider>
        <GlobalApi>
          <App />
        </GlobalApi>
      </QueryProvider>
    </Router>
  </StrictMode>,
);
