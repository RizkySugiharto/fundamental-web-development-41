import type { TodoItemInterface } from "../App";
import Checkbox from "./Checkbox";

interface Props {
  index: number;
  item: TodoItemInterface;
  isDisplayed?: boolean;
  onDoneChange: (item: TodoItemInterface, index: number) => void;
  onDeleteButtonClicked: (item: TodoItemInterface, index: number) => void;
}

export default function TodoItem(props: Props) {
  return (
    <>
      <div className={`bg-(--bg-background) rounded-sm px-5 py-3.5 flex flex-row items-center gap-3 border-b border-b-[#393A4B] ${props.isDisplayed ?? true ? `` : `hidden`}`}>
        <Checkbox onChange={() => props.onDoneChange(props.item, props.index)} checked={props.item.isDone} />
        <div className="border-none focus-visible:outline-0 text-sm text-[#C8CBE7] grow flex flex-col">
          <p className={props.item.isDone ? `line-through text-[#4D5067]` : ``}>{props.item.name}</p>
          <p className="text-[12px] text-[#c8cbe782]">{props.item.location} {props.item.date ? `• ${props.item.date.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' })}` : ``}</p>
        </div>
        <button className="text-[#494C6B] text-lg leading-5 active:text-[#3A7CFD] hover:text-[#3a7bfd85]" onClick={() => props.onDeleteButtonClicked(props.item, props.index)}>x</button>
      </div>
    </>
  );
}
