import { useState } from "react"

const App = () => {
  const [count,setCount] = useState(0);
  return (
    <div>
      <h1>Cart Count : {count}</h1>
      <button onClick={()=> setCount(count + 1)}>Add Item</button>
      <button onClick={()=> setCount(count > 0 ? count - 1 : 0)}>Remove Item</button>
      <button onClick={()=> setCount(0)}>Reset Item</button>
    </div>
  )
}

export default App
