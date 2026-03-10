import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import SearchBox from "./searchBox.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SearchBox />
  </StrictMode>,
);
