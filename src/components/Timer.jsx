import { useState, useEffect } from 'react';

export default function Timer() {
  const [seconds, setSeconds] = useState(60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRunning && seconds > 0) {
      interval = setInterval(() => setSeconds((prev) => prev - 1), 1000);
    } else if (seconds === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  return (
    <div>
      <h3>Осталось: {seconds} сек.</h3>
      <button onClick={() => setIsRunning(true)}>Старт</button>
      <button onClick={() => setIsRunning(false)} style={{ margin: '0 5px' }}>Пауза</button>
      <button onClick={() => { setIsRunning(false); setSeconds(60); }}>Сброс</button>
    </div>
  );
}