const container = document.getElementById("container");
const btn = document.getElementById("btn");
const clear = document.getElementById("clear");

function creteateGrid(rows){
    container.innerHTML = "";

    for(let i = 0; i<rows;i++){
    const row = document.createElement("div");
    row.classList.add("row");
    
    for(let j = 0; j<rows;j++){
        const square = document.createElement("div");
        square.classList.add("square");
        row.appendChild(square);
    }
    container.appendChild(row);
}
}

function generateRandomColor(){
    const red = (Math.random() * 255)+1;
    const green = (Math.random() * 255)+1;
    const blue = (Math.random() * 255)+1;
    return `rgb(${red},${green},${blue})`;
}

//Events

document.addEventListener("DOMContentLoaded", creteateGrid(16))

container.addEventListener("mouseover", (e) => {
    if(e.target.classList.contains("square")){
        e.target.style.backgroundColor = generateRandomColor();
    }
});

btn.addEventListener("click", () => {
    windowPrompt = prompt("Create anoter grid (Enter a number between 1-100")
    const rows = parseInt(windowPrompt);
    if(rows > 100 || rows < 1){
        alert("Please enter a number between 1 and 100");
    }

    creteateGrid(rows);   
});

clear.addEventListener("click", () => {
    const squares = document.querySelectorAll(".square");

    Array.from(squares).forEach(square => {
        square.style.backgroundColor = "#e0e0e0"
    })
})
