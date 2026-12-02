// Картка товару: усі дані (фото, назва, ціна) приходять через props.
export default function GoodsCard({ photo, name, price }) {
  return (
    <div className="card">
      <img src={photo} alt={name} />
      <h3>{name}</h3>
      <p className="price">{price} грн</p>
    </div>
  )
}
