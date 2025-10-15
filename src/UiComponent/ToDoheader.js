import React from "react";
import { useMemo } from "react";
export default function ToDoHeader({ toDoList, counts }) {
  // const { pending, ongoing, completed } = useMemo(counts, [toDoList]);
  const { pending, ongoing, completed } = useMemo(() => {
    return toDoList.reduce(
      (acc, task) => {
        acc[task.taskStatus]++;
        return acc;
      },
      { pending: 0, ongoing: 0, completed: 0 }
    );
  }, [toDoList]);

  return (
    <div>
      <h1>ToDo List : {toDoList.length}</h1> <span>Pending : {pending}</span>{" "}
      <span> | onGoing : {ongoing}</span> | <span>Completed : {completed}</span>
    </div>
  );
}
