import { useState } from "react";
import "./App.css";
function counterApp() {
  const [count,setCount] = useState(0)
  return (
    <>
    <div className="container">
      <h1>Counter App</h1>
      <h1>{count}</h1>
      <button onClick={()=> setCount(count+1)}>Increnment</button>
      <button onClick={()=> setCount(count-1)}>Decrement</button>
      <button onClick={()=> setCount(0)}>Reset</button>
    </div>
    </>
  )
}
export default counterApp