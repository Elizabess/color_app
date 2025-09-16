import { useState } from 'react';
import ColorConverter from './ColorConverter'; // Импортируем наш компонент
import './App.css';

function App() {
  return (
    <>
      <div>
        <h1>Конвертер HEX в RGB</h1>
        <ColorConverter /> {/* Добавляем компонент конвертера цветов */}
      </div>
    </>
  );
}

export default App;
