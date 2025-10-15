import React from "react";
import ToDoHeader from "../UiComponent/ToDoheader";
import ToDoInput from "../UiComponent/ToDoInput";
import ToDoList from "../UiComponent/ToDoList";
import useToDoStore from "./ToDOZuStandStore";

export default function ToDOZuStand() {
  const toDoList = useToDoStore((state) => state.toDoList);
  const counts = useToDoStore((state) => state.taskCounts);
  const input = useToDoStore((state) => state.input);
  const setInput = useToDoStore((state) => state.setInput);
  const addTask = useToDoStore((state) => state.addTask);
  const updateTaskStatus = useToDoStore((state) => state.updateTaskStatus);
  const deleteTask = useToDoStore((state) => state.deleteTask);

  return (
    <div>
      <ToDoHeader toDoList={toDoList} counts={counts} />
      <ToDoInput input={input} setInput={setInput} addTask={addTask} />
      <ToDoList
        toDoList={toDoList}
        updateTaskStatus={updateTaskStatus}
        deleteTask={deleteTask}
      />
    </div>
  );
}
