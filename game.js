let newbutton = document.createElement("button");
let resetbutton = document.createElement("button");
let resultbox = document.createElement("div");

resultbox.innerHTML = "<p>RESULT</p>";
resultbox.style.height = "5vh";
resultbox.style.textAlign = "center";
resultbox.style.fontSize = "40px";

newbutton.textContent = "Mode";
newbutton.style.marginLeft = "100px";
newbutton.style.height = "40px";
newbutton.style.width = "100px";
newbutton.style.marginTop = "30px";

resetbutton.textContent = "Reset Game";
resetbutton.style.height = "40px";
resetbutton.style.width = "100px";
resetbutton.style.marginLeft = "30px";
resetbutton.style.marginTop = "30px";

let container = document.querySelector(".main");
container.after(newbutton, resetbutton);
container.before(resultbox);

let mode = "dark";

newbutton.addEventListener("click", () => {
    if (mode == "dark") {
        document.body.style.backgroundColor = "black";
        alert("Dark mode activated");
        mode = "bright";
    } else {
        document.body.style.backgroundColor = "white";
        alert("Bright mode activated");
        mode = "dark";
    }
});

let boxes = document.querySelectorAll(".box");

let turnfirst = true;

const winningpatterns = [
    [0, 1, 2],
    [0, 4, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetgame = () => {
    turnfirst = true;
    enablebox();
    resultbox.innerText = "RESULT";
};

const enablebox = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const complete = () => {
    for (box of boxes) {
        box.disabled = true;
    }
};

const clickpattern = () => {
    for (patterns of winningpatterns) {
        let value1 = boxes[patterns[0]].innerText;
        let value2 = boxes[patterns[1]].innerText;
        let value3 = boxes[patterns[2]].innerText;
        if (value1 != "" && value2 != "" && value3 != "") {
            if (value1 === value2 && value2 === value3) {
                resultbox.innerText = "Congratulation the Winner is " + value1;
                complete();
            }
        }
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnfirst == true) {
            box.innerText = "O";
            turnfirst = false;
        } else {
            box.innerText = "X"
            turnfirst = true;
        }
        box.disabled = true;
        clickpattern();
    });
});

resetbutton.addEventListener("click", () => {
    resetgame();
    alert("Game has been reset!");
});
