let gameseq = [];
let userseq = [];
let h3 = document.querySelector("h3");
let btns = ["red", "green", "blue", "yellow"];

let started = false;
let level = 0;

document.addEventListener("keypress", function() {
    if (started == false) {
    console.log("game started");
    started = true;
    levelUp();
}
});

function gameflash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 200);
}

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 200);
}

function levelUp() {
    userseq = [];
    level++;
    h3.innerText = `Level ${level}`;
    // random btn choose
    let randIdx = Math.floor(Math.random( )* 3);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    // console.log(randBtn);
    // console.log(randColor);
    // console.log(randIdx);
    gameseq.push(randColor);
    console.log(gameseq);
    gameflash(randBtn);
}

function checkAns(idx) {
    console.log("cur level : ", level);
    // let idx = level - 1;
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h3.innerHTML = `Game Over! Your score was <b>${level}</b>. <br> Press any key to restart.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        resetGame();
    }
}

function btnPress() {
    // console.log(this);
    let btn = this;
    userflash(btn);
    userColor = btn.getAttribute("id");
    userseq.push(userColor);
    checkAns(userseq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function resetGame() {
    gameseq = [];
    userseq = [];
    started = false;
    level = 0;
}