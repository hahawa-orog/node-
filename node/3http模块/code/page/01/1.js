
    let btn=document.querySelector('button');
    let flag=true;
    // btn.style.backgroundColor='red';
    let col='red';
        btn.addEventListener('click',()=>{
            if(flag){
        btn.style.backgroundColor = col;
                
            }else{
        btn.style.backgroundColor = '';

            }
    console.log(flag);
    flag=!flag;
            
        })
