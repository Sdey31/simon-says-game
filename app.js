let gameSeq = [];
let userSeq = [];

let btns = ["red","yellow","green","purple"];

let started = false;
let level = 0;
let h2 = document.querySelector('h2');
let startBtn = document.querySelector('.start');

//start the game
startBtn.addEventListener("click",function(){
    startBtn.classList.add("vanice");
    if(started==false){
        console.log("game started");
        started = true;
        levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add('flash');
    setTimeout(function(){
        btn.classList.remove('flash');
    },250);
}

function levelUp(){
    userSeq =[];
    level++;
    h2.innerText = `Level ${level}`;

    //random button choose
    let randomColor = btns[Math.floor(Math.random()*4)];
    //push the color in gameSeq
    gameSeq.push(randomColor);
    console.log(gameSeq);
    let randomBtn = document.querySelector(`.${randomColor}`);
    //flash the random btn
    btnFlash(randomBtn);
}

function checkAns(idx){
   if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length== gameSeq.length){
            setTimeout(levelUp,1000);
        }
   }else{
        h2.innerHTML = `Game over ! Your score was <b>${level}</b> <br> press start to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },150);
        reset();
   }
}

function btnPress(){
    let btn = this;
    btnFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(let btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    startBtn.classList.remove("vanice");
    started = false;
    gameSeq =[];
    userSeq=[];
    level=0;
}


 