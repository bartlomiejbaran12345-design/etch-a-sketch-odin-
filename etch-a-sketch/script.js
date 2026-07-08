let isMouseDown = false;
document.body.addEventListener('mousedown', () => isMouseDown = true);
document.body.addEventListener('mouseup', () => isMouseDown = false);
document.body.addEventListener('mouseleave', () => isMouseDown = false);

function makeGrid(num) {
    if (num > 100) num = 100;

    const cont = document.querySelector("#container");
    cont.innerHTML = "";
    cont.style.border = "2px solid black";
    cont.style.width = "960px";
    cont.style.height = "960px";
    cont.style.display = "grid";
    cont.style.gridTemplateColumns = `repeat(${num}, 1fr)`;

    for (let i = 0; i < num * num; i++) {
        const square = document.createElement("div");
        square.addEventListener('mousedown', () => {
            square.style.backgroundColor = colorPicker.value;
        });
        square.addEventListener('mouseenter', () => {
            if (isMouseDown) {
                square.style.backgroundColor = colorPicker.value;
            }
        });
        cont.appendChild(square);
    }
}
makeGrid(16);

const btn = document.querySelector("button");
const colorPicker = document.querySelector("#colorPicker");

btn.addEventListener("click", () => {
    const num = prompt("Enter the number of squares per side for the new grid, remember maximum input you can enter is 100 otherwise it will be 100*100 grid.", 16);
    makeGrid(num);
});