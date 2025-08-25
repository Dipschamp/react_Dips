import React from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

function Home() {
  return (
    <div>
      <Navbar />
      <h2>Welcome to Home Page</h2>
      <Button text="Click Me" onClick={() => alert("Hello!")} />
    </div>
  );
}

export default Home;
