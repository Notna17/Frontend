// Компонент Header — функціональний. Дані приходять через props.
export default function Header({ name, birth, city, school, specialty }) {
  return (
    <header>
      <h2>{name}</h2>
      <p>Я народився {birth} у місті {city}</p>
      <p>
        Я навчався у школі/ліцеї номер {school}. Зараз навчаюся в КПІ за
        спеціальністю {specialty}.
      </p>
    </header>
  )
}
