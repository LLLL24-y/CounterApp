import { useState } from "react";
import './App.css';
function App(){
    const [count,setCount]=useState(0)
    const addCount=()=>{
        setCount(count+1);
        console.log(count);
    }
    const minusCount=()=>{
        setCount(count -1);
        console.log(count);
    }
    const reset=()=>{
        setCount(0);
    }
    return (
        <div className="Add">
            <h1>Counter: {count}</h1>
            <button onClick={addCount}>Add</button>
            <button onClick={minusCount}>Minus</button>
            <button onClick={reset}>Reset</button>
        </div>
        
    )
}
export default App;