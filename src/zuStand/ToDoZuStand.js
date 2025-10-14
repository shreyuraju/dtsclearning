import React from "react";
import ToDoHeader from "../UiComponent/ToDoheader";
import ToDoInput from "../UiComponent/ToDoInput";
import ToDoList from "../UiComponent/ToDoList";

export default function ToDOZuStand() {
  return (
    <div>
      <ToDoHeader />
      <ToDoInput />
      <ToDoList />
    </div>
  );
}
