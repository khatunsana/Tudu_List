const bodyEle = document.querySelector("body");

bodyEle.addEventListener("mousemove",(e)=>{
    const xCode = e.offsetX;
    const yCOde = e.offsetY;
    //console.log(xCode,yCOde);

    const spanEle = document.createElement("span");

    spanEle.style.left = `${xCode}px`;
    spanEle.style.top = `${yCOde}px`;

    const size = Math.random()*100;

    spanEle.style.width = `${size}px`;
    spanEle.style.height = `${size}px`;



    bodyEle.appendChild(spanEle);

    setTimeout(() => {
       spanEle.remove(); 
    }, 1000);
})