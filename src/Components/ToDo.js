import React, { useState, useEffect } from "react";

import ToDoHeader from "../UiComponent/ToDoheader";
import ToDoInput from "../UiComponent/ToDoInput";
import ToDoList from "../UiComponent/ToDoList";

let nextId = 0;

export default function ToDo() {
  const [input, setInput] = useState("");
  const [toDoList, setToDoList] = useState([]);

  const add = () => {
    if (input.trim().length > 0) {
      const newTask = {
        id: ++nextId,
        task: input,
        taskStatus: "pending",
      };

      setToDoList([...toDoList, newTask]);
      setInput(""); // clear input field
    }
  };

  const pending = toDoList.filter(
    (task) => task.taskStatus === "pending"
  ).length;

  const ongoing = toDoList.filter(
    (task) => task.taskStatus === "ongoing"
  ).length;
  const completed = toDoList.filter(
    (task) => task.taskStatus === "completed"
  ).length;

  const taskCounts = { pending, ongoing, completed };

  const updateTask = (id, newStatus) => {
    setToDoList((prevlist) =>
      prevlist.map((task) =>
        task.id === id ? { ...task, taskStatus: newStatus } : task
      )
    );
  };
  const deleteTask = (id) => {
    setToDoList((prevList) => prevList.filter((task) => task.id !== id));
  };
  return (
    <>
      <ToDoHeader toDoList={toDoList} counts={taskCounts} />
      <ToDoInput input={input} setInput={setInput} addTask={add} />
      <ToDoList
        toDoList={toDoList}
        updateTaskStatus={updateTask}
        deleteTask={deleteTask}
      />
    </>
  );
}
