import type React from "react";
import Checkbox from "./Checkbox";
import { useRef, useState } from "react";
import type { TodoItemInterface } from "../App";

interface Props {
  onAddButtonClicked: (newItem: TodoItemInterface) => void;
}

export default function AddTodoField(props: Props) {
  const [ isDone, setIsDone ] = useState<boolean>(false);
  const todoInputField = useRef<HTMLInputElement>(null);
  const locationInputField = useRef<HTMLInputElement>(null);
  const dateInputField = useRef<HTMLInputElement>(null);

  const onTodoInput = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!todoInputField.current?.value || !locationInputField.current?.value || !dateInputField?.current.value) return;
    props.onAddButtonClicked({
      name: todoInputField.current.value,
      location: locationInputField.current.value,
      isDone: isDone,
      date: new Date(dateInputField.current.value),
    });
    setIsDone(false);
  }

  const onAnyInputKeydown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key !== "Enter") return;
    if (!todoInputField.current?.value || !locationInputField.current?.value || !dateInputField?.current.value) return;
    props.onAddButtonClicked({
      name: todoInputField.current.value,
      location: locationInputField.current.value,
      isDone: isDone,
      date: new Date(dateInputField.current.value),
    });
    setIsDone(false);
  }

  return (
    <>
      <form onSubmit={onTodoInput} className="bg-(--bg-background) rounded-sm px-5 py-3.5 mt-10 flex flex-row items-center gap-3 shadow-sm">
        <Checkbox onChange={() => setIsDone(!isDone)} />
        <input
          ref={todoInputField}
          className="border-none focus-visible:outline-0 text-sm text-[#C8CBE7] grow"
          name="name"
          type="text"
          placeholder="Create a new todo..."
          onKeyDown={onAnyInputKeydown}
          />
        <input
          ref={locationInputField}
          className="border-none focus-visible:outline-0 text-sm text-[#C8CBE7] grow"
          name="location"
          type="text"
          placeholder="Type the location..."
          onKeyDown={onAnyInputKeydown}
        />
        <input
          ref={dateInputField}
          className="border-none focus-visible:outline-0 text-sm text-[#C8CBE7] grow"
          name="location"
          type="date"
          placeholder="Type the date..."
          onKeyDown={onAnyInputKeydown}
        />
      </form>
    </>
  );
}
