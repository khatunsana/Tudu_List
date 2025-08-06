let boxes = document.querySelectorAll(".box");
const restart = document.getElementById("Restart");
WinnerPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 6],
    [6, 7, 8],
];

boxes.forEach((boxe)=>{
    boxe.addEventListener("click",()=>{
        if(turn){
            boxe.innerText = "X";
            boxe.style. backgroundColor = "#7fffd4";
             boxe.style.fontSize = "30px";
            turn = false;
        }else{
            boxe.innerText = "O";
            boxe.style. backgroundColor = "#47bee6ff";
            boxe.style.fontSize = "30px";
            turn = true;

        }
         boxe.disabled = true;
         checkWinner();
    });
});

const checkWinner  = () =>{
    for(let pattern of WinnerPattern){
         let posval1 = boxes[pattern[0]].innerText;
         let posval2 = boxes[pattern[1]].innerText;
         let posval3 = boxes[pattern[2]].innerText;

         if(posval1 != "" && posval2 != "" && posval3 != ""){
            if(posval1 == posval2 && posval2 == posval3){
                document.getElementById("msg").innerHTML = `Congratulation! <span style="color:red;">${posval1} </span> player wins`;

                boxes.forEach((boxe)=>{
                    boxe.disabled = true;
                    if(boxe.innerHTML === ""){
                        boxe.style.backgroundColor = "#51057d";
                    }
                });
                 return;
            }
         }

    }
}

restart.addEventListener("click",() =>{
    boxes.forEach((boxe)=>{
        boxe.innerText = "";
        boxe.disabled = false ;
        boxe.style.backgroundColor = "#9a05f0";
    });
     turn = true;

     document.getElementById("msg").innerHTML= "Lets play the Game";
});