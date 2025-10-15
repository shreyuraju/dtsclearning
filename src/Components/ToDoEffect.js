import React, { useState, useEffect } from "react";

import ToDoHeader from "../UiComponent/ToDoheader";
import ToDoInput from "../UiComponent/ToDoInput";
import ToDoList from "../UiComponent/ToDoList";

let nextId = 0;

export default function ToDo() {
  const [countPending, setCountPending] = useState(0);
  const [countOngoing, setCountOngoing] = useState(0);
  const [countCompleted, setCountCompleted] = useState(0);

  const taskCounts = { countPending, countOngoing, countCompleted };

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

  useEffect(() => {
    const pending = toDoList.filter(
      (task) => task.taskStatus === "pending"
    ).length;

    const ongoing = toDoList.filter(
      (task) => task.taskStatus === "ongoing"
    ).length;
    const completed = toDoList.filter(
      (task) => task.taskStatus === "completed"
    ).length;
    setCountPending(pending);
    setCountOngoing(ongoing);
    setCountCompleted(completed);
  }, [toDoList]);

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
