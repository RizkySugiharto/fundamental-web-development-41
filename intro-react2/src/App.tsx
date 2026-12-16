import { Link } from "react-router";

export default function HomePage() {
  return (
    <>
      <h1>Home Page</h1>
      <Link to="/login">
        <button>Login</button>
      </Link>
      <br />
      <p>or</p>
      <br />
      <Link to="/register">
        <button>Register</button>
      </Link>
    </>
  )
};