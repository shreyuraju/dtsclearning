import React from "react";
import { useToDo } from "./TodoContext";

import ToDoHeader from "../UiComponent/ToDoheader";
import ToDoInput from "../UiComponent/ToDoInput";
import ToDoList from "../UiComponent/ToDoList";

export default function ToDoo() {
  const { input, setInput, toDoList, add, updateTask, deleteTask, taskCounts } =
    useToDo();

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
