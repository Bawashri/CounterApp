import React , {useState} from 'react'
import './App.css'

function CounterApp() {
    const[count , setCount] = useState(0);

    const colorClass = count > 0 ? "positive" : count < 0? "negative" : "neutral";
  return (
    <div >
     <div className='container'>
      <h1>Counter App</h1>

      <h2 className={`count ${colorClass}`}>{count}</h2>

      <div className="buttons">
        <button className="btn decrement" onClick={() => setCount(count - 1)}>
          Decrement
        </button>

        <button className="btn reset" onClick={() => setCount(0)}>
          Reset
        </button>

        <button className="btn increment" onClick={() => setCount(count + 1)}>
          Increment
        </button>
        </div>
     </div>
    </div>
  )
}

export default CounterApp
