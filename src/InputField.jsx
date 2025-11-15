import React, { useState } from 'react'

function InputField  ()  {
  const [text,  setText] = useState("")
  return (
    <div>
       <input 
       type="text" 
       value={text}
       onChange={(e) => setText(e.target.value)}
       /> 
       <h2>You typed: {text}</h2>
    </div>
  )
}

export default InputField