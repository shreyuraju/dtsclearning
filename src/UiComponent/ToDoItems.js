import React from "react";
import useToDoStore from "../zuStand/ToDOZuStandStore";

export default function ToDoItem({ item }) {
  const updateTaskStatus = useToDoStore((state) => state.updateTaskStatus);
  const deleteTask = useToDoStore((state) => state.deleteTask);

  return (
    <li>
      {item.task} - <strong>{item.taskStatus}</strong>{" "}
      <select
        value={item.taskStatus}
        onChange={(e) => updateTaskStatus(item.id, e.target.value)}
      >
        <option value="pending">Pending</option>
        <option value="ongoing">On Going</option>
        <option value="completed">Completed</option>
      </select>
      <button onClick={() => deleteTask(item.id)}>Delete</button>
    </li>
  );
}
