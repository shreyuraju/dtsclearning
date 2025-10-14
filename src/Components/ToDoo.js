import React from "react";
import { useToDo } from "./TodoContext";

let nextId = 0;

export default function ToDoo() {
  const { input, setInput, toDoList, add, updateTask, deleteTask, taskCounts } =
    useToDo();

  return (
    <>
      <div>
        <h1>ToDo List : {toDoList.length}</h1>
        <span>Pending : {taskCounts.pending}</span>{" "}
        <span> | onGoing : {taskCounts.ongoing}</span> |{" "}
        <span>Completed : {taskCounts.completed}</span> <br />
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
