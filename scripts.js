let boxNumber = 16;
const maxSizePx = 960;


function getRandomColor() {
    let randomColor = Math.floor(Math.random() * 0xFFFFFF).toString(16);
    return `#${randomColor}`;
}

function initGrid() {
    const container = document.getElementById('container');

    // remove all children from container
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }

    for (let rowNum = 1; rowNum <= boxNumber; rowNum++) {

        const row = document.createElement('div');
        row.className = 'row';
        container.appendChild(row);

        for (let colNum = 1; colNum <= boxNumber; colNum++) {
            const box = document.createElement('div');
            box.className = 'box';

            box.style.height = maxSizePx / boxNumber;
            box.style.width = maxSizePx / boxNumber;

            box.addEventListener('mouseenter', () => {
                box.classList.toggle('mouseover');
                box.style.backgroundColor = getRandomColor();
            });
            box.addEventListener('mouseleave', () => box.classList.toggle('mouseover'));

            row.appendChild(box);
        }
    }
}

initGrid();

const sizeButton = document.getElementById('sizeButton');
sizeButton.addEventListener('click', () => {
    let newSize = prompt(`Enter new grid size (max ${boxNumber}):`);
    if (newSize !== null) {
        let numericSize = parseInt(newSize);

        if (isNaN(numericSize) || numericSize < 1 || numericSize > 100) {
            alert('Invalid size. Please enter a number between 1 and 100.');
            return;
        }

        boxNumber = numericSize;
        initGrid();
    }
});
