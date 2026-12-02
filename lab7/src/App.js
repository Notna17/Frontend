import Task1 from './task1/Task1';
import Task2 from './task2/Task2';

// Яке завдання показати — залежить від частини адреси після # (#task1 або #task2)
export default function App() {
  const page = window.location.hash;

  if (page === '#task2') return <Task2 />;
  if (page === '#task1') return <Task1 />;

  // Якщо відкрили просто localhost:3000 — відправляємо на головну сторінку
  window.location.replace('/lab7.html');
  return null;
}
