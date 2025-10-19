let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");
const msg = document.querySelector("#msg");

//comp choice 
const generatecompchoice = () =>
{
    const options = ["rock","paper","scissors"];
    //rock paper scissor
   const randomindex= Math.floor(Math.random()*3);
   return options[randomindex];
};

const drawgame =()=>
{
  // console.log("game was drawed.");
   msg.innerText="Game was Draw. Play again.";
   msg.style.backgroundColor="#081b31";
};

const showwinner=(userwin,Userchoice,compchoice)=>
{
 if(userwin)
 {
    userScore++;
    userscorepara.innerText=userScore;
   // console.log("you win !");
    msg.innerText=`You win! Your ${Userchoice} beats ${compchoice}`;
    msg.style.backgroundColor="green";
 }
 else{
    compScore++;
    compscorepara.innerText=compScore;
    //console.log("you lose!");
    msg.innerText=`You lost. ${compchoice} beats your ${Userchoice}`;
    msg.style.backgroundColor="red";
 }
};


const playgame = (Userchoice) =>
{
   // console.log("user choice =",Userchoice);
    //generate computer choice  -> modular 
   const compchoice = generatecompchoice();
   //console.log("computer choice =",compchoice);

   if(Userchoice===compchoice)
   {
    //draw game
    drawgame();
   }
   else{
    let userwin=true;
    if(Userchoice==="rock")
    {
        //scissors paper
       userwin= compchoice=== "paper"? false : true;
    }
    else if(Userchoice==="paper")
    {
        //rock scissor
        userwin=compchoice==="scissors"?false : true;
    }
    else{
        //rock paper
        userwin=compchoice === "rock" ? false : true;
    }
    showwinner(userwin,Userchoice,compchoice);
   }
};



choices.forEach((choice) => {
  
choice.addEventListener("click",()=>
{
    const Userchoice=choice.getAttribute("id");
   // console.log("choice was clicked",Userchoice);
    playgame(Userchoice);
});    
});

