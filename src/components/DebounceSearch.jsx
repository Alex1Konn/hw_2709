import { useState, useEffect } from 'react';

export default function DebounceSearch() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Поиск (задержка 500мс)" />
      <p>Реальный запрос для: <b>{debouncedQuery}</b></p>
    </div>
  );
}