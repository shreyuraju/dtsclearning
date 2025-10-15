import React, { useState, useMemo } from "react";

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

  // const pending = useMemo(() => {
  //   return toDoList.filter((task) => task.taskStatus === "pending").length;
  // }, [toDoList]);

  // const { ongoing, completed } = useMemo(() => {
  //   let counts = { ongoing: 0, completed: 0 };

  //   for (let task of toDoList) {
  //     counts[task.taskStatus]++;
  //   }
  //   return counts;
  // }, [toDoList]);

  const taskCounts = useMemo(() => {
    const counts = {
      pending: 0,
      ongoing: 0,
      completed: 0,
    };

    for (let task of toDoList) {
      if (counts.hasOwnProperty(task.taskStatus)) {
        counts[task.taskStatus]++;
      }
    }

    return counts;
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
