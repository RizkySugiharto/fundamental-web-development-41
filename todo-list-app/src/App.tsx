import { useEffect, useState } from "react";
import heroDark from "./assets/hero-dark.png";
import AddTodoField from "./components/AddTodoField";
import TodoContainer from "./components/TodoContainer";
import { toast } from "react-toastify";

export interface TodoItemInterface {
  name: string;
  location: string;
  isDone: boolean;
  date?: Date;
}

export default function HomePage() {
  const crrntTheme = localStorage.getItem("theme");
  const [theme, setTheme] = useState<"dark" | "light">(localStorage.getItem("theme") == "light" ? "light" : "dark");
  const [ todoItems, setTodoItems ] = useState<TodoItemInterface[]>([
    {
      name: "Complete online JavaScript course",
      location: "Online",
      isDone: true,
    },
    {
      name: "Jog around the park 3x",
      location: "Park",
      isDone: false,
    },
    {
      name: "10 minutes meditation",
      location: "Hosue",
      isDone: false,
    },
    {
      name: "Read for 1 hour",
      location: "House",
      isDone: false,
    },
    {
      name: "Pick up groceries",
      location: "Supermarket",
      isDone: false,
    },
    {
      name: "Complete Todo App on Frontend Mentor",
      location: "House",
      isDone: false,
    },
  ]);

  const onThemeChanged = () => {
    const newTheme = theme == "light" ? "dark" : "light";
    setTheme(newTheme);
  }

  const onClearCompletedButtonClicked = () => {
    setTodoItems((crrnt) => crrnt.filter(v => !v.isDone));
  }

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <div className="w-full h-50 absolute top-0">
        <img className="w-full h-full object-cover object-center relative" src={heroDark} alt="Hero Image" />
        <div className="bg-linear-135 from-[#3710BD] to-[#A42395] w-full h-full absolute top-0 opacity-70"></div>
      </div>
      <div className="relative mt-12 px-6 w-full max-w-xl">
        <div className="flex justify-between align-middle">
          <p className="tracking-[10px] font-bold text-2xl text-white">TODO</p>
          <label className="swap swap-rotate text-white">
            <input type="checkbox" className="theme-controller" value="synthwave" onChange={onThemeChanged} />
            <svg
              className={`${crrntTheme == "dark" ? "swap-on" : "swap-off"} h-8 w-8 fill-current`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24">
              <path
                d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
            </svg>
            <svg
              className={`${crrntTheme == "light" ? "swap-on" : "swap-off"} h-8 w-8 fill-current`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24">
              <path
                d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
            </svg>
          </label>
        </div>
        <AddTodoField onAddButtonClicked={(newItem) => {
          for (const todoItem of todoItems) {
            if (
              todoItem.name == newItem.name &&
              todoItem.location == newItem.location &&
              todoItem.date.getTime() == newItem.date.getTime()
            ) {
              return toast.error("Todo sudah ada. Silahkan bikin todo yang lain.")
            }
          }
          setTodoItems((crrnt) => [...crrnt, newItem])
        }} />
        <TodoContainer
          onDoneChange={(_, index) => {
            setTodoItems((crrnt) => {
              return crrnt.map((v, i) => i == index ? {...v, isDone: !v.isDone} : v);
            });
          }}
          onDeleteButtonClicked={(_, index) => {
            setTodoItems((crrnt) => crrnt.filter((_, i) => i !== index));
          }}
          onClearCompletedButtonClicked={onClearCompletedButtonClicked}
        values={todoItems} />
        <p className="text-[#5B5E7E] text-sm text-center my-10">Drag and drop to reorder list</p>
      </div>
    </>
  )
};