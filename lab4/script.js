document.addEventListener('DOMContentLoaded', () => {
    const variantNumber = 26;
    const firstTargetNumber = (variantNumber % 10) + 1;
    const secondTargetNumber = (firstTargetNumber % 10) + 1;

    const firstTarget = document.getElementById(`item-${firstTargetNumber}`);
    const secondTarget = document.querySelector(`#item-${secondTargetNumber}`);

    let firstClicked = false;
    let secondClicked = false;

    function changeFirstColor() {
        firstClicked = !firstClicked;

        firstTarget.style.backgroundColor = firstClicked ? "brown" : "lime";
        firstTarget.style.color = firstClicked ? "lime" : "brown";
    }

    function changeSecondColor() {
        secondClicked = !secondClicked;

        secondTarget.style.backgroundColor = secondClicked ? "navy" : "pink";
        secondTarget.style.color = secondClicked ? "pink" : "navy";
    }

    const imageElement = document.getElementById('mainImage');
    const imageWrapper = document.getElementById('imageWrapper');
    const defaultImageSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D1%96%D0%B7_%D0%B2%D0%B8%D1%81%D0%BE%D1%82%D0%B8_%D0%BF%D1%82%D0%B0%D1%88%D0%B8%D0%BD%D0%BE%D0%B3%D0%BE_%D0%BF%D0%BE%D0%BB%D1%8C%D0%BE%D1%82%D1%83_3.JPG/1920px-%D0%97%D0%B0%D0%BC%D0%BE%D0%BA_%D1%96%D0%B7_%D0%B2%D0%B8%D1%81%D0%BE%D1%82%D0%B8_%D0%BF%D1%82%D0%B0%D1%88%D0%B8%D0%BD%D0%BE%D0%B3%D0%BE_%D0%BF%D0%BE%D0%BB%D1%8C%D0%BE%D1%82%D1%83_3.JPG?utm_source=uk.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail';
    let currentWidth = imageElement ? imageElement.width || 320 : 320;

    const addImage = () => {
        if (document.getElementById('mainImage')) {
            return;
        }

        const img = document.createElement('img');
        img.id = 'mainImage';
        img.src = defaultImageSrc;
        img.alt = 'Місто Мукачево';
        img.width = currentWidth;
        imageWrapper.appendChild(img);
    };

    const increaseImage = () => {
        const img = document.getElementById('mainImage');
        if (!img) {
            return;
        }

        currentWidth += 30;
        img.width = currentWidth;
    };

    const decreaseImage = () => {
        const img = document.getElementById('mainImage');
        if (!img) {
            return;
        }

        currentWidth = Math.max(80, currentWidth - 30);
        img.width = currentWidth;
    };

    const removeImage = () => {
        const img = document.getElementById('mainImage');
        if (img) {
            img.remove();
        }
    };
    firstTarget.addEventListener("click", changeFirstColor);
    secondTarget.addEventListener("click", changeSecondColor);
    document.querySelector('[data-action="add"]').addEventListener('click', addImage);
    document.querySelector('[data-action="increase"]').addEventListener('click', increaseImage);
    document.querySelector('[data-action="decrease"]').addEventListener('click', decreaseImage);
    document.querySelector('[data-action="remove"]').addEventListener('click', removeImage);
});
