import React, { useState, createContext, useContext } from "react";

const ToDoContext = createContext();

export const useToDo = () => {
  return useContext(ToDoContext);
};

let nextId = 0;

export const ToDoProvider = ({ children }) => {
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

  const taskCounts = toDoList.reduce(
    (counts, task) => {
      counts[task.taskStatus]++;
      return counts;
    },
    { pending: 0, ongoing: 0, completed: 0 }
  );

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
    <ToDoContext.Provider
      value={{
        input,
        setInput,
        toDoList,
        add,
        updateTask,
        deleteTask,
        taskCounts,
      }}
    >
      {children}
    </ToDoContext.Provider>
  );
};
