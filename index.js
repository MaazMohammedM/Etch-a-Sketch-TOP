
let container = document.querySelector(".container");
let btn = document.querySelector("#btn");
let containerWidth = container.clientWidth;

function createGrid() {
    let number = Number(prompt("Enter the Number"));
    if (number > 100) {
        alert("Number not allowed more then 100");
        return;
    }
    container.innerHTML = "";
    for (let i = 0; i < number; i++) {
        let rowSec = document.createElement("div");
        rowSec.classList.add("row");
        for (let j = 0; j < number; j++) {
            let elem = document.createElement("div");
            let elemWidthHeight = containerWidth / number;
            elem.style.width = `${elemWidthHeight}px`;
            elem.style.height = `${elemWidthHeight}px`;
            elem.style.cursor = "pointer";
            rowSec.appendChild(elem);
            elem.addEventListener("mouseover", (e) => {
                e.target.style.backgroundColor = `rgb(${Math.floor(Math.random() * 255) + 1},${Math.floor(Math.random() * 255) + 1},${Math.floor(Math.random() * 255) + 1})`;
            },{once:true});

            let count = 0;

            elem.addEventListener("mouseover",(e)=>{
                if(count<10){
                    count++;
                    e.target.style.opacity = count/10;
                    console.log(count);
                }

            })
        }

        container.appendChild(rowSec);
    }
}
btn.addEventListener("click", createGrid);