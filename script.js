window.onload=function(){

document.querySelector(".sidebar").style.display="none";
document.querySelector(".main-content").style.display="none";

}

function login(){

let username=document.getElementById("login-username").value;
let password=document.getElementById("login-password").value;

if(username==="admin" && password==="1234"){

document.getElementById("section-login").style.display="none";
document.querySelector(".sidebar").style.display="block";
document.querySelector(".main-content").style.display="block";

}

else{
alert("Wrong login");
}

}

function showSection(section){

document.getElementById("section-dashboard").style.display="none";
document.getElementById("section-chat").style.display="none";
document.getElementById("section-appointments").style.display="none";

document.getElementById("section-"+section).style.display="block";

}

function sendMessage(){

let input=document.getElementById("userInput");
let text=input.value;

if(text==="") return;

let chatBox=document.getElementById("chat-box");

let user=document.createElement("div");
user.className="message user-msg";
user.innerText=text;

chatBox.appendChild(user);

let bot=document.createElement("div");
bot.className="message bot-msg";

if(text.includes("fever")){
bot.innerText="Drink water and take rest.";
}
else if(text.includes("headache")){
bot.innerText="It may be stress or dehydration.";
}
else{
bot.innerText="Please consult a doctor.";
}

setTimeout(()=>{
chatBox.appendChild(bot);
chatBox.scrollTop=chatBox.scrollHeight;
},800);

input.value="";

}

function bookAppointment(){

let dept=document.getElementById("dept").value;
let date=document.getElementById("date").value;

if(date===""){
alert("Select date");
return;
}

alert("Appointment booked in "+dept+" on "+date);

}