interface Props {
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

export default function Checkbox(props: Props) {
  return (
    <>
      <div className="relative flex items-center justify-center">
        <input
          className="peer w-5 h-5 rounded-[10000px] border border-[#393A4B] hover:border-[#3A7CFD] checked:bg-linear-135 from-[#55DDFF] to-[#C058F3] checked:border-none appearance-none"
          type="checkbox"
          onChange={props.onChange}
          checked={props.checked}
        />
        <svg
          className="pointer-events-none left-1 absolute h-3 w-3 text-white opacity-0 transition-opacity peer-checked:opacity-100"
          xmlns="http://w3.org"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
    </>
  );
}
