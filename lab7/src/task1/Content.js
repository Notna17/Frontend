import { Component } from 'react'
import Image from './Image'

const IMAGE_SRC =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D1%96%D0%B7_%D0%B2%D0%B8%D1%81%D0%BE%D1%82%D0%B8_%D0%BF%D1%82%D0%B0%D1%88%D0%B8%D0%BD%D0%BE%D0%B3%D0%BE_%D0%BF%D0%BE%D0%BB%D1%8C%D0%BE%D1%82%D1%83_3.JPG/1920px-%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D1%96%D0%B7_%D0%B2%D0%B8%D1%81%D0%BE%D1%82%D0%B8_%D0%BF%D1%82%D0%B0%D1%88%D0%B8%D0%BD%D0%BE%D0%B3%D0%BE_%D0%BF%D0%BE%D0%BB%D1%8C%D0%BE%D1%82%D1%83_3.JPG'

export default class Content extends Component {
  constructor(props) {
    super(props)
    this.state = {
      firstClicked: null,    // стан кліків по "Відеоігри" (item-7)
      secondClicked: null,   // стан кліків по заголовку "Мої улюблені книги" (item-8)
      imageVisible: true,    // чи є картинка на сторінці
      imageWidth: 320,       // ширина картинки
    }
  }

  toggleFirst = () => {
    this.setState((s) => ({ firstClicked: s.firstClicked === null ? true : !s.firstClicked }))
  }

  toggleSecond = () => {
    this.setState((s) => ({ secondClicked: s.secondClicked === null ? true : !s.secondClicked }))
  }

  addImage = () => this.setState({ imageVisible: true })

  removeImage = () => this.setState({ imageVisible: false })

  increaseImage = () => {
    if (!this.state.imageVisible) return
    this.setState((s) => ({ imageWidth: s.imageWidth + 30 }))
  }

  decreaseImage = () => {
    if (!this.state.imageVisible) return
    this.setState((s) => ({ imageWidth: Math.max(80, s.imageWidth - 30) }))
  }

  render() {
    const { firstClicked, secondClicked, imageVisible, imageWidth } = this.state

    const firstStyle =
      firstClicked === null
        ? {}
        : firstClicked
          ? { backgroundColor: 'brown', color: 'lime' }
          : { backgroundColor: 'lime', color: 'brown' }
    const secondStyle =
      secondClicked === null
        ? {}
        : secondClicked
          ? { backgroundColor: 'navy', color: 'pink' }
          : { backgroundColor: 'pink', color: 'navy' }

    return (
      <div>
        <h3>Хобі:</h3>
        <ul>
          <li>НРІ</li>
          <li>Музика</li>
          <li
            id="item-7"
            onClick={this.toggleFirst}
            style={firstStyle}
          >
            Відеоігри
          </li>
        </ul>

        <h3
          id="item-8"
          onClick={this.toggleSecond}
          style={secondStyle}
        >
          Мої улюблені книги:
        </h3>
        <ol>
          <li>Жага до життя (Джек Лондон)</li>
          <li>Мартін Іден (Джек Лондон)</li>
          <li>Дивак (Камю)</li>
        </ol>

        <p>
          Мене пов'язує дуже смішна особиста історія з Мукачевим. тому нехай це
          місто буде як моє улюблене, чому ні
        </p>

        {imageVisible && (
          <a href="https://mukachevo-rada.gov.ua/">
            <Image src={IMAGE_SRC} width={imageWidth} alt="Місто Мукачево" />
          </a>
        )}

        <div>
          <button type="button" onClick={this.addImage}>Додати</button>
          <button type="button" onClick={this.increaseImage}>Збільшити</button>
          <button type="button" onClick={this.decreaseImage}>Зменшити</button>
          <button type="button" onClick={this.removeImage}>Видалити</button>
        </div>
      </div>
    )
  }
}
