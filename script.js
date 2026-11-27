const container = document.querySelector(".container");
const btn = document.querySelector(".numSquares");
let number = 16;

function createGrid(number) {
    container.setAttribute("style", `display: grid;width: 800px;height: 800px;grid-template-columns: repeat(${number}, 1fr);grid-template-rows: repeat(${number}, 1fr);`);
    for (let i = 0; i < number*number; i++) {
        let square = document.createElement("div");
        square.classList.add(`square_${i}`);
        square.setAttribute("id", "sqr");
        container.appendChild(square);
        square.addEventListener('mouseenter', () => {
            let redRandom = Math.floor(Math.random() * 255);
            let greenRandom = Math.floor(Math.random() * 255);
            let blueRandom = Math.floor(Math.random() * 255);
            square.setAttribute("style", `background-color: rgb(${redRandom},${greenRandom},${blueRandom});transition: ease-in-out;`);
        });
        square.addEventListener('mouseleave', () => {
            square.setAttribute("style", `background: #fff;transition: ${number}s;`);
        });
    };
}

createGrid(number);

btn.addEventListener('click', () => {
    let newNum = +prompt("give a new number of square to like (16 means 16x16): ");
    if (typeof(newNum) != "number" || !Number.isInteger(newNum)) {
        alert("do not give a string or float values")
        return;
    }
    if (newNum == 0) {
        container.replaceChildren();
        return;
    }
    if (newNum > 100 || newNum < 0) {
        alert("give a number bigger than 0 and less than a 100 pls ^_^");
        return;
    }
    container.replaceChildren();

    createGrid(newNum);
})