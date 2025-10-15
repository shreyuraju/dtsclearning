import "./styles.css";
import { BrowserRouter as Router } from "react-router-dom";

import Navigation from "./Navigation";
import AppRoutes from "./Routes";

export default function App() {
  return (
    <Router>
      <Navigation />
      <AppRoutes />
    </Router>
  );
}
