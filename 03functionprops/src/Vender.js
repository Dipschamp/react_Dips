import React, { useState } from 'react';

function Vender({ data }) {
  const [vendor, setVendor] = useState({ name: '', age: '' });

  return (
    <>
      <h1>Vendor Component</h1>
      <input 
        type="text" 
        placeholder="Enter vendor name" 
        value={vendor.name}
        onChange={(e) => setVendor({ ...vendor, name: e.target.value })}
      />
      <input 
        type="number" 
        placeholder="Enter vendor age" 
        value={vendor.age}
        onChange={(e) => setVendor({ ...vendor, age: e.target.value })}
      />
      <button onClick={() => data("vendor", vendor)}>VENDOR INFO</button>
    </>
  );
}

export default Vender;
