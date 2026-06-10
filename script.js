const buttonsDiv = document.getElementById("buttons");
const timerEl = document.getElementById("timer");

const userNumberEl = document.getElementById("userNumber");
const realNumberEl = document.getElementById("realNumber");
const resultEl = document.getElementById("result");
const historyEl = document.getElementById("history");

let historyData = [];

for(let i=0;i<=9;i++){

let btn=document.createElement("button");
btn.innerText=i;

btn.addEventListener("click",()=>{

startGame(i);

});

buttonsDiv.appendChild(btn);

}

function startGame(selected){

let time=5;

timerEl.innerText=time;

let interval=setInterval(()=>{

time--;
timerEl.innerText=time;

if(time<=0){

clearInterval(interval);

let real;

if(Math.random() < 0.5){
    real = selected;
}else{
    real = Math.floor(Math.random() * 10);
}

userNumberEl.innerText=selected;
realNumberEl.innerText=real;

let result=
selected===real ? "WIN 🎉" : "LOSE ❌";

resultEl.innerText=result;

historyData.unshift({
selected,
real,
result
});

if(historyData.length>5){
historyData.pop();
}

updateHistory();

}

},1000);

}

function updateHistory(){

historyEl.innerHTML="";

historyData.forEach(item=>{

historyEl.innerHTML+=`
<tr>
<td>${item.selected}</td>
<td>${item.real}</td>
<td>${item.result}</td>
</tr>
`;

});

}