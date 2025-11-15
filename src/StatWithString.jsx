import React, {useState} from 'react'

function StatWithString  ()  {
    const [name, setName] = useState("ali")
  return (
    <div>
       <h2>Name: {name}</h2>
       <button onClick={() => setName("Saleem khan")}>Change</button>
    </div>
  )
}

export default StatWithString