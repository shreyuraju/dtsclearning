import React from "react";
import { Routes, Route } from "react-router-dom";

import ToDo from "./Components/ToDo";
import ToDoEffect from "./Components/ToDoEffect";
import ToDOZuStand from "./zuStand/ToDoZuStand";
import ToDoMemo from "./Components/ToDoMemo";
import ToDoo from "./Components/ToDoo";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/todousestate" element={<ToDo />} />
      <Route path="/todouseeffect" element={<ToDoEffect />} />
      <Route path="/todomemo" element={<ToDoMemo />} />
      <Route path="/todousecontext" element={<ToDoo />} />
      <Route path="/todozustand" element={<ToDOZuStand />} />
    </Routes>
  );
}
