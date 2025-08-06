

const body = document.getElementsByTagName("body")[0];

function setColor(name){
        body.style.backgroundColor = name;
}

function randomColor(){
     const redColor = Math.random(Math.random() * 225);   
     const greenColor = Math.random(Math.random() * 225);   
     const blueColor = Math.random(Math.random() * 225);  
     
     const color = `rgb(${redColor},${greenColor},${blueColor})`;

     //body.style.backgroundColor = color;
     body.style.backgroundColor = color;
}