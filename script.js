let btn=document.querySelector('.btn')
let input=document.querySelector('#input')
let tuduList=document.querySelector('.tudo-list')
let ul=document.querySelector('.list-item')

function TudoAdd(){
    if(input.value == ""){
        alert('plzz Enter your todu')
    }else{
        let li=document.createElement('li');
        li.innerHTML=`${input.value } <i class="fa-solid fa-xmark"></i>`;
       ul.appendChild(li)
       input.value=''
       li.querySelector('i').addEventListener('click',()=>{
        li.remove()
       })
    }
}


btn.addEventListener("click",TudoAdd);
