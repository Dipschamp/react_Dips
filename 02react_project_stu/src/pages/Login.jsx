import React, { useState } from "react";
import Button from "../components/Button";

function Login() {
  const [username, setUsername] = useState("");

  return (
    <div>
      <h2>Login Page</h2>
      <input 
        type="text" 
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)} 
      />
      <Button text="Login" onClick={() => alert(`Hello ${username}`)} />
    </div>
  );
}

export default Login;
