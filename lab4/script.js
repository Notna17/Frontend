document.addEventListener('DOMContentLoaded', () => {
    const variantNumber = 26;
    const firstTargetNumber = (variantNumber % 10) + 1;
    const secondTargetNumber = (firstTargetNumber % 10) + 1;

    const firstTarget = document.getElementById(`item-${firstTargetNumber}`);
    const secondTarget = document.querySelector(`#item-${secondTargetNumber}`);

    const toggleColors = (element) => {
        if (!element) {
            return;
        }

        element.classList.toggle('active');
    };

    if (firstTarget) {
        firstTarget.addEventListener('click', () => toggleColors(firstTarget));
    }

    if (secondTarget) {
        secondTarget.addEventListener('click', () => toggleColors(secondTarget));
    }

    const imageElement = document.getElementById('mainImage');
    const imageWrapper = document.getElementById('imageWrapper');
    const defaultImageSrc = 'https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SgHdNgDx_1GJ0nz-nJtZZ0ils2DclTXjR9yW9ZkS50R6MUuXZDSGjeIGAxx-ryh0P2Sg6qZMpE0FJyQYo3MeEg5AmFGk9Yc42waWKyKO0PVno3X0jNGMvgpHlBjqd1NlvUU91a=s1360-w1360-h1020';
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

    document.querySelector('[data-action="add"]').addEventListener('click', addImage);
    document.querySelector('[data-action="increase"]').addEventListener('click', increaseImage);
    document.querySelector('[data-action="decrease"]').addEventListener('click', decreaseImage);
    document.querySelector('[data-action="remove"]').addEventListener('click', removeImage);
});
