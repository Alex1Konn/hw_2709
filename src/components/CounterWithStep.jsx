import { useState } from 'react';

export default function CounterWithStep() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const handleStepChange = (e) => {
    const val = e.target.value;
    if (val === '' || /^\d+$/.test(val)) {
      setStep(val === '' ? 0 : Number(val));
    }
  };

  return (
    <div>
      <h3>Счётчик: {count}</h3>
      <button onClick={() => setCount(count - step)}>−</button>
      <button onClick={() => setCount(count + step)} style={{ margin: '0 10px' }}>+</button>
      <input 
        type="text" 
        value={step} 
        onChange={handleStepChange} 
        placeholder="Шаг" 
        style={{ width: '50px' }}
      />
    </div>
  );
}