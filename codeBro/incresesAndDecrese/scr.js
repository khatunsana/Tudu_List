 const countable = document.getElementById("countable")
 const increse = document.getElementById("increse-btn");
const decrese = document.getElementById("dcrese-btn");
const reset  = document.getElementById("reset-btn");
let count = 0;

increse.addEventListener("click",()=>{
    count++;

    countable.innerText=count;
});

decrese.addEventListener("click",()=>{
    count--;

    countable.innerText = count;
});

reset.addEventListener("click",()=>{
    count = 0;

    countable.innerText = count;
});