let mod = document.getElementById('mod')
let btn = document.getElementById('btn')
let modal = document.querySelector('.modal')
let owerflay = document.querySelector(".owerflay")

function addCls(){
   modal.classList.remove('hidden')
    owerflay.classList.remove('hidden')
}

function removeCls(){
   modal.classList.add('hidden')
   owerflay.classList.add('hidden')
}

   mod.addEventListener('click' ,()=>{
 addCls()
   })

   btn.addEventListener('click' , ()=>{
    removeCls()
   })
   
   document.addEventListener('keydown',(event)=>{
      if(event.key =='Escape'){
        removeCls()
      }
   })
 owerflay.addEventListener('click',()=>{
   modal.classList.add('hidden')
   owerflay.classList.add('hidden')
 })