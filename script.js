let container = document.getElementById('container')
for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 16; j++) {
        let div = document.createElement('div');
        container.appendChild(div);
        div.class = 'grid'
        console.log("created div");
    }
}