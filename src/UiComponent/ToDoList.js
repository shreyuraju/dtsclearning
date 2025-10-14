import React from "react";
import useToDoStore from "../zuStand/ToDOZuStandStore";
import ToDoItem from "./ToDoItems";

export default function ToDoList() {
  const toDoList = useToDoStore((state) => state.toDoList);

  return (
    <ol>
      {toDoList &&
        toDoList.map((item) => <ToDoItem key={item.id} item={item} />)}
    </ol>
  );
}
