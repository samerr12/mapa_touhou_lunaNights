function LoadBGGrid() {

    var width = (window.innerWidth > 0) ? window.innerWidth : screen.width;
    var height = (window.innerHeight > 0) ? window.innerHeight : screen.height;

    var cell_numb = 16;

    const BG_grid_container = document.getElementById('BG_grid-container');

    if (width < 768) {
        cell_numb = 8;
    }

    for (let i = 0; i < 100; i++) {
        const gridLine = document.createElement('div');
        gridLine.classList.add('BG_grid-line');
        gridLine.style.width = (width / cell_numb) + 'px';
        gridLine.style.height = (width / cell_numb) + 'px';
        BG_grid_container.appendChild(gridLine);
    }

}

LoadBGGrid();