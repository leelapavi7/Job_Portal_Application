import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import UserContext from "./contexts/UserContext.jsx";

createRoot(document.getElementById("root")).render(
  <UserContext>
    <App />
  </UserContext>
);
