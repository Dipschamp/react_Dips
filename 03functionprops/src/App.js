// import logo from './logo.svg';
import React from 'react';
import User from './User';
import './App.css';
import Vender from './Vender';

function App() {
 function handleData(type, data) {
    if (type === "user") {
      console.log('hello',type);
      alert(`User Name: ${data.name}, Age: ${data.age}`);
      console.log("User:", data);
    } else if (type === "vendor") {
      alert(`Vendor Name: ${data.name}, Age: ${data.age}`);
      console.log("Vendor:", data);
    }
  }
  return (
    
    <>
     
      <h1>Function Props Example</h1>
      <User data={handleData} />
      <br />
      <Vender data={handleData} />
        
    </>
    
  );
}

export default App;
