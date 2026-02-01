let paragraph=document.getElementById("para")
let button =document.getElementById("btn")

button.addEventListener("click", function(){
    paragraph.classList.add("highlight")
})

  let buttons = document.getElementById("bnts");
  buttons.addEventListener("click", function () {
    paragraph.classList.remove("highlight");
  }); 


  let btn  =document.getElementById("toogle")
  toogle.addEventListener("click",()=>{
    paragraph.classList.toggle("highlight")
  })


  let checkClass= document.getElementById("check")
  checkClass.addEventListener("click", function(){
    if (paragraph.classList.contains("highlight")) {
      alert("Class exists");
    } else {
      alert("Class is not exists");
    }
  });


  let activeBtn =document.getElementById("active")
  activeBtn.addEventListener("click", function(){
    paragraph.classList.toggle("active-btn")
  })

  let changeBgd= document.getElementById("dark")
  changeBgd.addEventListener("click", function(){
   document.body.classList.toggle("darkmode")
  })