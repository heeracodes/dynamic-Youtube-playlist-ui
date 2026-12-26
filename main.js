
let a = document.querySelector(".container").innerHTML
let container = document.querySelector(".container")
document.querySelector(".btn").addEventListener("click",()=>{
  container.innerHTML = a + container.innerHTML
})
document.querySelector(".delete-btn").addEventListener("click",()=>{
  
  if(!container.lastElementChild){
  }
  container.lastElementChild.remove()
})

