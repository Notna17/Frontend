import './task2.css';
import GoodsCard from './GoodsCard'

// Масив товарів. Кожен об'єкт перетворюється на одну картку через props.
const goods = [
  { id: 1, name: 'Навушники бездротові', price: 1899, photo: 'https://cdn.stocksnap.io/img-thumbs/960w/EXCBJA3FFQ.jpg' },
  { id: 2, name: 'Механічна клавіатура', price: 2499, photo: 'https://live.staticflickr.com/3402/3556966155_b6a4686b68_b.jpg' },
  { id: 3, name: 'Ігрова миша', price: 999, photo: 'https://api.openverse.org/v1/images/c693207a-e6d9-4b96-bdad-2a19cae0ebb8/thumb/' },
  { id: 4, name: 'Монітор"', price: 7999, photo: 'https://live.staticflickr.com/1/922887_93c2e10872.jpg' },
  { id: 5, name: 'Веб-камера', price: 1299, photo: 'https://live.staticflickr.com/5141/5660540713_a73b06df8f_b.jpg' },
  { id: 6, name: 'Портативна колонка', price: 1599, photo: 'https://live.staticflickr.com/4112/5409743290_effe0cc888_b.jpg' },
]

export default function Task2() {
  return (
    <main className="page2">
      <h1>Галерея товарів</h1>
      <div className="gallery">
        {goods.map((item) => (
          <GoodsCard
            key={item.id}
            photo={item.photo}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </main>
  )
}
