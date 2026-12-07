import { useState, useEffect } from 'react';

export default function LiveTitle() {
  const [text, setText] = useState('');

  useEffect(() => {
    const originalTitle = document.title;
    document.title = text || 'Мое приложение';
    return () => { document.title = originalTitle; };
  }, [text]);

  return (
    <input 
      type="text" 
      placeholder="Текст появится во вкладке браузера" 
      value={text} 
      onChange={(e) => setText(e.target.value)} 
      style={{ width: '100%' }}
    />
  );
}