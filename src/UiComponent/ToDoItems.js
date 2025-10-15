import React from "react";

export default function ToDoItem({ item, deleteTask, updateTaskStatus }) {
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
