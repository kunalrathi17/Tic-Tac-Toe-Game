let tile = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let turnO = true;
let newgame = document.querySelector(".New");
let message = document.querySelector(".msg");
let player = document.querySelector(".player");
const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

tile.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO === true){
            box.innerText = "O";
            turnO = false;
            box.style.color = "red";
        }
        else {
            box.innerText = "X";
            turnO = true;
            box.style.color = "blue";
        }
        box.disabled = true;
        checkwinner(); 
    })
})

const checkwinner = () => {
    for(pattern of winpatterns){
        let value1 = tile[pattern[0]].innerText;
        let value2 = tile[pattern[1]].innerText;
        let value3 = tile[pattern[2]].innerText;

        if (value1 != "" && value2 != "" && value3 != ""){
            if (value1 === value2 && value1 === value3 && value2 === value3){
                disable();
                showwinner(value1);
            }
        }
    }
}

const showwinner = (value1) => {
    player.innerText = `Congratulations !!! Winner is ${value1}`;
    message.classList.remove("hide");
    reset.classList.add("hide");
}

const disable = () => {
    for (let box of tile){
        box.disabled = true;
    }
}

const enable = () => {
    for (let box of tile){
        box.disabled = false;
    }
}

const resetgame = () => {
    for(let box of tile){
    turnO = true;
    box.disabled = false;
    box.innerText ="";
    message.classList.add("hide")
    reset.classList.remove("hide")
    enable();
    }
}

newgame.addEventListener("click", resetgame);
reset.addEventListener("click", resetgame);

