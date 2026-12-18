import { useState } from "react";

export default function StatePage() {
  const [counter, setCounter] = useState<number>(0);

  const addCounter = () => {
    setCounter((crrnt) => ++crrnt);
  }

  return (
    <>
      <div className="flex justify-center items-center gap-3">
        <h1 className="text-2xl">{counter}</h1>
        <button className="btn bg-green-500 text-white" onClick={addCounter}>Add</button>
      </div>
    </>
  );
}
