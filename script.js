// Create Divs for Grid
let container = document.getElementById('container')
function createGrid(n) {
    container.innerHTML = '';
    let size = (960 - (n * 2)) / (n * 2);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            let div = document.createElement('div');
            div.classList.add('grid');
            div.addEventListener('mouseover', color)
            div.style.padding = `${size}px`;
            container.appendChild(div);
        }
    }
}
createGrid(16);

// Color square
function color(event) {
    if (event.target.classList.contains('colored')) {
        let color = window.getComputedStyle(event.target).backgroundColor;
        opacity = color.match(/([\d.]+)\)/);
        newOpacity = parseFloat(opacity[1]) + 0.1;
        color = color.replace(/[^,]+(?=\))/, newOpacity);
        event.target.style.backgroundColor = color;
    } else {
        event.target.classList.add('colored');
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        event.target.style.backgroundColor = `rgba(${r}, ${g}, ${b}, 0.1)`
    }
    console.log(color)
}

// Set Grid Size
let gridButton = document.getElementById('gridButton');
gridButton.addEventListener('click', setGridSize)
function setGridSize(event) {
    input = prompt('Select grid size (max: 100)');
    while (isNaN(parseInt(input)) || !(input > 0) || !(input <= 100)) {
        input = prompt('Select grid size (max: 100)');
    }
    createGrid(input);
}

// Clear Board
let clearButton = document.getElementById('clearButton');
clearButton.addEventListener('click', clearBoard);
function clearBoard(event) {
    let grid = document.querySelectorAll('.grid');
    grid.forEach(square => {
        square.style.backgroundColor = 'rgb(128, 0, 128)';
        square.classList.remove('colored');
        
    })
}