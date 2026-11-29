var buttons=document.querySelectorAll(".filtr-button");
var cards=document.querySelectorAll(".asmida");
buttons.forEach(function(button){
    button.addEventListener("click",function(){
        var filter=button.dataset.filter;
        var category=card.dataset.category;
        if(filter===""||filter===category){
            card.classList.add("hidden");
        }else{
            
        }
    })
})
// console.log(buttons)
