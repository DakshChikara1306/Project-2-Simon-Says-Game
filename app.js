
let gameseq =[];
let userseq =[];
let started = false;
let level =0;
let h2 = document.querySelector("h2");
const statsEl = document.querySelector("#stats");
let btns = ["red"  , "yellow" , "green" , "purple"];


document.addEventListener("keypress", function(){
    if(started==false){
        console.log("Game is started");
        started = true;
        levelUp();
    }
});
function levelUp(){
    userseq=[];
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randColr = btns[randIdx];
    let randBtn = document.querySelector(`.${randColr}`);
    gameseq.push(randColr);
    gameflash(randBtn);
    updateStats();
}
let best = 0;
function updateStats() {
    const score = Math.max(0, level - 1);
    statsEl.textContent = `Score: ${score} | Best: ${best}`;
  }
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click"  , btnPress);
}
function btnPress(){
    let btn = this;
    userFlash(btn);
    let usercolr = btn.getAttribute("id");
    userseq.push(usercolr);
    checkAns(userseq.length-1);
}


function gameflash(btn){
    btn.classList.add("gameflash");
    setTimeout(function(){
        btn.classList.remove("gameflash");
    } , 250);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    } , 250);
}


function checkAns(idx){
    if(userseq[idx]==gameseq[idx]){
       if(userseq.length==gameseq.length){
        setTimeout(levelUp , 1000);
       }
    }else{
        const score = Math.max(0, level - 1);          
        if (score > best) {                            
          best = score;
        }
        h2.innerText = `Game Over! Score: ${score}. Press any key to start.`; 
        reset();
      }
    
    
}
function reset (){
    started = false;
    gameseq=[];
    userseq=[];
    level=0;
    updateStats();
}
