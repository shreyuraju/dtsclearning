import React, { useState, useEffect } from "react";

let nextId = 0;

export default function ToDo() {
  const [countPending, setCountPending] = useState(0);
  const [countOngoing, setCountOngoing] = useState(0);
  const [countCompleted, setCountCompleted] = useState(0);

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
      <div>
        <h1>ToDo List : {toDoList.length}</h1>
        <span>Pending : {countPending}</span>{" "}
        <span> | onGoing : {countOngoing}</span> |{" "}
        <span>Completed : {countCompleted}</span> <br />
        <br />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter here"
          required
        />
        <button onClick={add}>Add</button>
        <ol>
          {toDoList.map((item) => (
            <li key={item.id}>
              {item.task} - <strong>{item.taskStatus}</strong>{" "}
              <select
                value={item.taskStatus}
                onChange={(e) => updateTask(item.id, e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="ongoing">On Going</option>
                <option value="completed">Completed</option>
              </select>
              <button onClick={() => deleteTask(item.id)}>Delete</button>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
