let boxes = document.querySelectorAll(".box");
let rst = document.querySelector(".resetbtn");
let turnO = true;
let h4 = document.querySelector("h4");
const winpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]

];
const disableboxes = () => {
    for (let box of boxes) {
        box.disabled = true;

    }
};

const enableboxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const reset = () => {
    turnO = true;
    enableboxes();

};
boxes.forEach((box) => {
    box.addEventListener("click", function() {
        console.log("box was clicked");
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkwinner();
    })
    reset();
});

const checkwinner = () => {
    for (let pattern of winpattern) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;
        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                disableboxes()
                h4.innerText = `Game winner is : ${pos1val}`;

            }
        }
    }
}

rst.addEventListener("click", function() {
    reset();
    setTimeout(() => document.querySelector("body").style.backgroundColor = "red", 200);
    setTimeout(function() {
        document.querySelector("body").style.backgroundColor = "#548687";
    }, 350)
});