import React from "react";
import { Link } from "react-router-dom";

export default function Navigation() {
  return (
    <nav>
      <Link to="/todousestate">useState</Link>
      <Link to="/todouseeffect">useEffect</Link>
      <Link to="/todomemo">useMemo</Link>
      <Link to="/todousecontext">useContext</Link>
      <Link to="/todozustand">zuStand</Link>
    </nav>
  );
}
