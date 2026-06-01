import { useState } from 'react';
import './App.css';

const App = () => {
  const [count, setCount] = useState(0);

  const onIncrease = () => {
    setCount(prev => prev + 1);
  };

  const onDecrease = () => {
    setCount(prev => prev - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className='container'>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <div className="buttons">
        <button onClick={onIncrease}>Increase</button>
        <button onClick={onDecrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default App;
