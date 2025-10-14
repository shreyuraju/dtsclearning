import React from "react";
import useToDoStore from "../zuStand/ToDOZuStandStore";
import { useMemo } from "react";
export default function ToDoHeader() {
  const toDoList = useToDoStore((state) => state.toDoList);
  const counts = useToDoStore((state) => state.taskCounts);
  const { pending, ongoing, completed } = useMemo(counts, [toDoList]);
  return (
    <div>
      <h1>ToDo List : {toDoList.length}</h1> <span>Pending : {pending}</span>{" "}
      <span> | onGoing : {ongoing}</span> | <span>Completed : {completed}</span>
    </div>
  );
}
