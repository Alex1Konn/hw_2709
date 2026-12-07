import React from 'react';
import CounterWithStep from './components/CounterWithStep';
import LiveTitle from './components/LiveTitle';
import Timer from './components/Timer';
import ValidatedForm from './components/ValidatedForm';
import TodoList from './components/TodoList';
import UserData from './components/UserData';
import DebounceSearch from './components/DebounceSearch';
import ThemeToggle from './components/ThemeToggle';
import SystemInfo from './components/SystemInfo'; // Компонент, использующий хуки

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Финальные задания React</h1>
      
      <section style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>1. Счётчик с шагом</h2>
        <CounterWithStep />
      </section>

      <section style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>2. Живой заголовок</h2>
        <LiveTitle />
      </section>

      <section style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>3. Таймер</h2>
        <Timer />
      </section>
      
      <section style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>4. Валидация формы</h2>
        <ValidatedForm />
      </section>

      <section style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>5. Список дел (Todo)</h2>
        <TodoList />
      </section>

      <section style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>6. API Данные</h2>
        <UserData />
      </section>

      <section style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>7. Debounce Поиск</h2>
        <DebounceSearch />
      </section>

      <section style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>8. Тема (LocalStorage)</h2>
        <ThemeToggle />
      </section>

      <section style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>9. Размер окна и Статус</h2>
        <SystemInfo />
      </section>
    </div>
  );
}

export default App;