import React, {useState} from 'react'
import StatWithString from './StatWithString.jsx'
import StatWithObject from './StatWithObject.jsx'
import InputField from './InputField.jsx'

function App  ()  {
  const  [count, setCount] = useState(0)
  return (
    <div>

      {/*   useState With String Example  */}
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
      <button onClick={() => setCount(count -1)}>Reset</button>

      <StatWithString />

      <StatWithObject name="ali" age="22"/>

      <InputField />
    </div>
  )
}

export default App