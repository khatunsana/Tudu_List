const imageContainer = document.querySelector('.img-container');
const btn = document.querySelector('.btn');
 const ingNum = 6;
btn.addEventListener('click',()=>{
    for (let i = 0; i < ingNum; i++) {
        const newImage = document.createElement("img");
      newImage.src =`https://picsum.photos//300?random=${Math.floor(Math.random()*1000)}`;
      imageContainer.appendChild(newImage);
        
    }
   
});