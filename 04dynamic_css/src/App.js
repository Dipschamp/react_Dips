// import logo from './logo.svg';
import React, { useState } from 'react';
import './App.css';

function App() {

  const [color, setColor] = useState("white");
  // const [textColor, setTextColor] = useState("black");
  const [backgroundColor, setBackgroundColor] = useState("rgb(76, 5, 88)");
  const [borderColor, setBorderColor] = useState("black");

  const changeColor = () => {
    setColor("yellow");
    // setTextColor("white");
    setBackgroundColor("red");
    setBorderColor("white");
  };

  return (
    <>
     <hi>This is color changer using dynamic in background and text also</hi>
     <br/>
     <br/>
     <div className="box" style={{backgroundColor:backgroundColor,color:color,border:borderColor}}>hello</div>
     <br/>
     <button onClick={changeColor}>RED</button>
     <br></br>
     <button onClick={() => {setBackgroundColor("rgb(76, 5, 88)");setColor('white');setBorderColor("black")}}>Default</button>

    </>
  );
}

export default App;
