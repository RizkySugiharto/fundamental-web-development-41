import Checkbox from "./Checkbox";

interface Props {
  name: string;
}

export default function TodoItem(props: Props) {
  return (
    <>
      <div className="bg-[#25273D] rounded-sm px-5 py-3.5 flex flex-row items-center gap-3 border-b border-b-[#393A4B]">
        <Checkbox />
        <input
          className="border-none focus-visible:outline-0 text-sm text-[#C8CBE7] grow"
          type="text"
          placeholder="New a new todo name..."
          value={props.name}
          disabled
        />
        <button className="text-[#494C6B] text-lg leading-5 active:text-[#3A7CFD] hover:text-[#3a7bfd85]">x</button>
      </div>
    </>
  );
}
