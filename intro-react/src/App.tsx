import { Link } from "react-router";
import Button from "./components/Button";

export default function HomePage() {
  return (
    <>
      <h1>Home Page</h1>
      <Link to="/about-us">
        <Button text="About Us" />
      </Link>
      <br /><br />
      <Link to="/register">
        <Button text="Register" />
      </Link>
      <h1>Hello</h1>
      <h2>Hello</h2>

      {/* Grid */}
      <div className="grid grid-cols-1 grid-rows gap-5 md:grid-cols-3 lg:grid-cols-5">
        <div className="bg-red-300">1</div>
        <div className="bg-red-300">2</div>
        <div className="bg-red-300">3</div>
        <div className="bg-red-300">4</div>
        <div className="bg-red-300">5</div>
      </div>

      {/* Flexbox */}
      <div className="flex justify-end items-center">
        <h1 className="text-[240px] text-[#AA87AF]">Hello World</h1>
      </div>

      <button className="btn btn-dash btn-warning">Warning</button>
    </>
  )
};