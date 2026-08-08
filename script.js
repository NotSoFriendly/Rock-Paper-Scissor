const buttons=document.querySelectorAll("button");
let humanchoice,machinechoice,humancount=0,machinecount=0;
const humanDisplay = document.querySelector("#human-count");
const machineDisplay = document.querySelector("#machine-count");
const machinetext = document.querySelector("#bod");
const wintext = document.querySelector("#displayer");
let winner;
function update(winner){
    if(winner==="Human"){
        humancount++;
        humanDisplay.textContent=humancount;
    }
      else if(winner==="Machine"){
        machinecount++;
        machineDisplay.textContent=machinecount;
    }
}
function show(winner){
wintext.textContent=`${winner} gets the point`
}
function display(machinechoice){
    if(machinechoice==0){
        machinetext.textContent="Rock";
    }
    else if(machinechoice==1){
        machinetext.textContent="Paper";
    }
    if(machinechoice==2){
        machinetext.textContent="Scissor";
    }
}
function decide(humanchoice,machinechoice) {
    if(humanchoice==machinechoice){
        return "No one";
    }
    else if(humanchoice===(machinechoice+1)%3){
        return "Human";
    }
    else{
        return "Machine";
    }
}
for (let i=0;i<buttons.length;i++){

    let button=buttons[i];
    button.addEventListener("click",()=> {
        button.style.background = "black";
    for (let btn of buttons){
        btn.disabled=true;
    }
    humanchoice=Number(button.dataset.value);

machinechoice=Math.floor(Math.random() * 3);
display(machinechoice);
winner=decide(humanchoice,machinechoice);
show(winner);
update(winner);
    if (machinecount===5 || humancount===5){
        if(winner==="Human"){
            wintext.textContent="Congratulations you Won!!!"; 
        }
        else{
            wintext.textContent="You can't beat a machine";
        }
        for (let btn of buttons){
            btn.disabled=true;
        } 
        return; 
    }
setTimeout(()=> {
    for (let btn of buttons){
        wintext.textContent="";
        machinetext.textContent="";
        btn.disabled=false;
        button.style.background = "";
    }
}, 2000);
});
}