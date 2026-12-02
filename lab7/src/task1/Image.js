// Компонент Image — функціональний. Нічого не знає про стан: лише показує те, що отримав у props.
export default function Image({ src, width, alt }) {
  return <img src={src} width={width} alt={alt} />
}
