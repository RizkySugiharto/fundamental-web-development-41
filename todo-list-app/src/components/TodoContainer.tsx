import { useState } from "react";
import type { TodoItemInterface } from "../App";
import TodoItem from "./TodoItem";

interface Props {
  values: TodoItemInterface[];
  onDoneChange: (item: TodoItemInterface, index: number) => void;
  onDeleteButtonClicked: (item: TodoItemInterface, index: number) => void;
  onClearCompletedButtonClicked: () => void;
}

export default function TodoContainer(props: Props) {
  const [ filter, setFilter ] = useState<"all" | "active" | "completed">("all");

  return (
    <>
      <div className="bg-(--bg-background) rounded-sm mt-4 shadow-sm">
        {props.values.map((v, i) => {
          let isDisplayed = true;

          if (filter == "active") {
            isDisplayed = !v.isDone
          } else if (filter == "completed") {
            isDisplayed = v.isDone
          }

          return (
            <TodoItem
              key={i}
              index={i}
              item={v}
              isDisplayed={isDisplayed}
              onDoneChange={props.onDoneChange}
              onDeleteButtonClicked={props.onDeleteButtonClicked}
            />
          )
        })}
        <div className="bg-(--bg-background) rounded-sm text-sm text-[#5B5E7E] px-5 py-3.5 pb-5.5 flex flex-row items-center justify-between gap-3">
          <p>{props.values.filter((v) => !v.isDone).length} items left</p>
          <button className="hover:text-[#3a7bfd85] active:text-[#3A7CFD]" onClick={props.onClearCompletedButtonClicked}>Clear Completed</button>
        </div>
      </div>
      <div className="bg-(--bg-background) rounded-sm px-5 py-4 mt-3.5 text-[#5B5E7E] font-bold flex flex-row items-center justify-center gap-5 shadow-sm">
        <button className={`${filter == "all" ? "text-[#3A7CFD]" : ""} hover:text-[#3a7bfd85]`} onClick={() => setFilter("all")}>All</button>
        <button className={`${filter == "active" ? "text-[#3A7CFD]" : ""} hover:text-[#3a7bfd85]`} onClick={() => setFilter("active")}>Active</button>
        <button className={`${filter == "completed" ? "text-[#3A7CFD]" : ""} hover:text-[#3a7bfd85]`} onClick={() => setFilter("completed")}>Completed</button>
      </div>
    </>
  );
}
