import React, {useState} from 'react'

function StatWithObject  ()  {
    const [user, setUser] = useState({name: "ali", age: 22});
  return (
    <div>
      <h2>{user.name}</h2>
      <p>Age:{user.age}</p>

      <button onClick={() => setUser({...user, age: user.age + 1})}>Increase age</button>
    </div>
  )
}

export default StatWithObject