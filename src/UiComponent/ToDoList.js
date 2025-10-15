import React from "react";
import ToDoItem from "./ToDoItems";

export default function ToDoList({ toDoList, deleteTask, updateTaskStatus }) {
  return (
    <ol>
      {toDoList &&
        toDoList.map((item) => (
          <ToDoItem
            key={item.id}
            item={item}
            updateTaskStatus={updateTaskStatus}
            deleteTask={deleteTask}
          />
        ))}
    </ol>
  );
}
