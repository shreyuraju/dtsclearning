import React from "react";
import useToDoStore from "../zuStand/ToDOZuStandStore";

export default function ToDoInput() {
  const input = useToDoStore((state) => state.input);
  const setInput = useToDoStore((state) => state.setInput);
  const addTask = useToDoStore((state) => state.addTask);

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter here"
        required
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}
