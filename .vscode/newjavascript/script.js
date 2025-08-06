const button = document.querySelectorAll('.box')
const body = document.querySelector("body")
button.forEach(function(box){
    box.addEventListener('click',function(color){
        if(color.target.id === 'box1'){
            body.style.backgroundColor = '#7776B3'
             

        }
        if(color.target.id === 'box2'){
            body.style.backgroundColor = '#E49BFF'
             

        }
        if(color.target.id === 'box3'){
            body.style.backgroundColor = '#009FBD'
             

        }
        if(color.target.id === 'box4'){
            body.style.backgroundColor = '#FFF078'
             

        }
        if(color.target.id === 'box5'){
            body.style.backgroundColor = '#FFB4C2'
             

        }
    })

})