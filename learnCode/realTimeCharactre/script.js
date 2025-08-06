 let textarea = document.getElementById("textarea");
 let para = document.getElementById("total-char");
let para1 = document.getElementById("remaining-char");

textarea.addEventListener("keyup",()=>{

    upgateCount();
    // updateRemaining();
})
upgateCount();

function upgateCount() {
     para.innerText = textarea.value.length;
     para1.innerText = textarea.getAttribute("maxLength")-textarea.value.length;
    
}

// function updateRemaining(params) {
//     para1.innerText = textarea.getAttribute("maxLength")-textarea;
// }
    
