import Checkbox from "./Checkbox";

export default function SearchBar() {
  return (
    <>
      <div className="bg-[#25273D] rounded-sm px-5 py-3.5 mt-10 flex flex-row items-center gap-3 shadow-sm">
        <Checkbox />
        <input
          className="border-none focus-visible:outline-0 text-sm text-[#C8CBE7] grow"
          type="text"
          placeholder="Create a new todo..."
        />
      </div>
    </>
  );
}
