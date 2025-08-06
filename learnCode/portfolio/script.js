var typed = new Typed('#element', {
    strings: ['Software Developer', 'Educator.'],
    typeSpeed: 70,
  });


  const prevEl = document.querySelector(".prev");
  const nextEl = document.querySelector(".next");
  const imgContainer = document.querySelector(".img-container");
  const imgEl = document.querySelectorAll(".pr-img");
  let currImg =1;
  let timeOut;

  nextEl.addEventListener("click",()=>{
     currImg++;
     clearInterval(timeOut);
     updateImg();
  });

  prevEl.addEventListener("click",()=>{
    currImg--;
    clearTimeout(timeOut);
    updateImg();
  })

  updateImg();

  function updateImg(){
    if(currImg > imgEl.length){
        currImg = 1;
    }else if(currImg < 1){
       currImg = imgEl.length;
    }
    imgContainer.style.transform = `translateX(${-(currImg-1)*100}%)`;

    timeOut =   setTimeout(() => {
        currImg++;
        updateImg();
    }, 2000);

  }