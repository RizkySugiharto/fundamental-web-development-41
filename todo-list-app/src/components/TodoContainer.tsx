import TodoItem from "./TodoItem";

interface Props {
  values: string[];
}

export default function TodoContainer(props: Props) {
  return (
    <>
      <div className="bg-[#25273D] rounded-sm mt-4 shadow-sm">
        {props.values.map((v) => (
          <TodoItem name={v} />
        ))}
        <div className="bg-[#25273D] rounded-sm text-sm text-[#5B5E7E] px-5 py-3.5 pb-5.5 flex flex-row items-center justify-between gap-3">
          <p>{props.values.length} items left</p>
          <button className="hover:text-[#3a7bfd85] active:text-[#3A7CFD]">Clear Completed</button>
        </div>
      </div>
    </>
  );
}
