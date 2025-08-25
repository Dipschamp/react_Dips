import React, { useState } from 'react';

function User({ data }) {
  const [user, setUser] = useState({ name: '', age: '' });

  return (
    <>
      <h1>User Component</h1>
      <input 
        type="text" 
        placeholder="Enter your name" 
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
      />
      <input 
        type="number" 
        placeholder="Enter your age" 
        value={user.age}
        onChange={(e) => setUser({ ...user, age: e.target.value })}
      />
      <button onClick={() => data("user", user)}>USER INFO</button>
    </>
  );
}

export default User;
