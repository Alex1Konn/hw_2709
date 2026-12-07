import { useState, useEffect } from 'react';

// Кастомные хуки (можно вынести в отдельные файлы, но для простоты оставим тут)
function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  useEffect(() => {
    const handleResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return size;
}

function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  return isOnline;
}

export default function SystemInfo() {
  const { width, height } = useWindowSize();
  const isOnline = useOnlineStatus();

  return (
    <div>
      <p>Размер окна: {width} x {height}</p>
      <p>Статус: {isOnline ? '🟢 Онлайн' : '🔴 Оффлайн'}</p>
    </div>
  );
}