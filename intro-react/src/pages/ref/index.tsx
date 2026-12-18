import React, { useRef, useState } from "react";

export default function RefPage() {
  const inputUsername = useRef<HTMLInputElement>(null);
  const inputPassword = useRef<HTMLInputElement>(null);
  const [username, setUsername] = useState<string>("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    setUsername(inputUsername.current?.value || "anonymous");
  };

  return (
    <>
      <h1>Welcome, {username}</h1>
      <form onSubmit={handleSubmit}>
        <input
          ref={inputUsername}
          type="text"
          className="input"
          placeholder="username"
        />
        <input
          ref={inputPassword}
          type="password"
          className="input"
          placeholder="password"
        />
        <button type="submit" className="btn bg-green-700">Submit</button>
      </form>
    </>
  );
}
