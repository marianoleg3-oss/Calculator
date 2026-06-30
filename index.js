const display = document.getElementById("display")


function appendtoDisplay(input){
     display.value += input;
}
function cleare(input){
      display.value = "";
}
function calculate(){
    
    display.value = eval(display.value);
    
   }
    
