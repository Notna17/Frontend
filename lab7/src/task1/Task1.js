import Header from './Header';
import Content from './Content';
import './task1.css';

export default function Task1() {
  return (
    <main className="page1">
      <Header
        name="Добровольський Антон Володимирович"
        birth="16.09.2007"
        city="Луцьк"
        school="9"
        specialty="121"
      />
      <Content />
    </main>
  );
}
