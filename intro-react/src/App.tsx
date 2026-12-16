import { Link } from "react-router";

export default function HomePage() {
  return (
    <>
      <h1>Home Page</h1>
      <Link to="/about-us">
        <button>About Us</button>
      </Link>
      <br /><br />
      <Link to="/register">
        <button>Register</button>
      </Link>
    </>
  )
};