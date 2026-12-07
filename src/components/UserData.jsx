import { useState, useEffect } from 'react';

export default function UserData() {
  const [userId, setUserId] = useState('1');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
          signal: controller.signal
        });
        if (!response.ok) throw new Error('Ошибка');
        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    return () => controller.abort();
  }, [userId]);

  return (
    <div>
      <input value={userId} onChange={e => setUserId(e.target.value)} placeholder="ID пользователя (1-10)" />
      {loading && <p>Загрузка...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      {data && <p>Имя: {data.name}, Email: {data.email}</p>}
    </div>
  );
}