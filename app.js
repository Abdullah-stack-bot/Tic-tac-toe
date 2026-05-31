let boxes= document.querySelectorAll(".box");
let msgcontainer=document.querySelector(".msgcontainer");
let newbutton=document.querySelector("#newbutton");
let reset=document.querySelector("#reset");
let msg=document.querySelector("#msg")
let msg1=document.querySelector("#msg1")
let msg2=document.querySelector("#msg2")
 let turno = true;//playerx//playero
 const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
 ];  




 boxes.forEach((box) => {
    box.addEventListener("click" , ()=>{
        console.log("box was clicked");
        if (turno){
        box.innerText="o";
        turno=false;
    }  else{
        box.innerText="x";
        turno="true";
    }
    box.disabled=true;
    
    checkWinner(winPatterns);
    });
});
        
      const showWinner = (winner) =>{
         msg.innerText='congraulations the winner is: ';
         msg1.innerText=winner;
         msgcontainer.classList.remove("hide");
         disableBoxes();
         

      
      };
      
       
      const resetGame =() =>{
         turno=true;
         enableBoxes();
         msgcontainer.classList.add("hide");
      };
     const disableBoxes=() =>{
      for (let box of boxes){
         box.disabled= true;
      }
     };
     const enableBoxes=() =>{
      for (let box of boxes){
      box.disabled=false;
      box.innerText = "" ;
      }
     };
    const isDraw=()=>{
      if (!showWinner){
         let Draw=true;
         if (box.innerText="")isDraw=flase;
      }
    }
      
 const checkWinner = () =>{
   for (let pattern of winPatterns) {
    let pos1Val=boxes[pattern[0]].innerText;
    let pos2Val=boxes[pattern[1]].innerText;
    let pos3Val=boxes[pattern[2]].innerText;
    if (pos1Val != "" && pos2Val != "" && pos3Val != " " ){
         if (pos1Val === pos2Val && pos2Val === pos3Val){
            console.log("winner", pos1Val);
         
            showWinner(pos1Val);
           isDraw(); 
            //exit the function since a winner is founded
         }
    }
   }
};


newbutton.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);
