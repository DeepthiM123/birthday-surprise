const messages = [

"❤️ You are my favourite person.",
"🥰 Your smile is my happiness.",
"💖 You are my safe place.",
"🌍 My world begins with you.",
"🤗 Your hugs heal everything.",
"😊 You make every day beautiful.",
"💪 I admire your strength.",
"🌱 I love your kind heart.",
"🏏 I love watching you enjoy cricket.",
"✈️ I can't wait to travel the world with you.",
"💍 Marrying you is my best decision.",
"🌸 Your kindness inspires me.",
"❤️ You make ordinary days magical.",
"🎁 Thank you for loving me.",
"🌙 My heart feels peaceful with you.",
"💞 You're my best friend.",
"😊 Your laughter is my favourite music.",
"💖 Every memory with you is precious.",
"🏡 Home is wherever you are.",
"🌈 You colour my life.",
"✨ Thank you for always supporting me.",
"🥹 You believe in me.",
"💝 Thank you for choosing me.",
"💫 I'm lucky to have you.",
"🌹 I love everything about you.",
"🫶 Forever isn't enough with you.",
"🎂 This is our first birthday after marriage ❤️",
"💖 I fall in love with you every day.",
"♾️ I'll always stand beside you.",
"👑 Happy 30th Birthday ರೀ ಯಜಮಾನರೇ ❤️ I Love You Forever."

];

const balloons=document.getElementById("balloons");

const popup=document.getElementById("popup");

const message=document.getElementById("message");

const counter=document.getElementById("counter");

let opened=0;

messages.forEach((text,index)=>{

const balloon=document.createElement("div");

balloon.className="balloon";

balloon.innerHTML="🎈";

balloon.onclick=function(){

message.innerHTML=text;

popup.style.display="flex";

balloon.style.visibility="hidden";

opened++;

counter.innerHTML=opened+" / 30 Balloons Opened";

if(opened===30){

setTimeout(function(){

alert("🎉 Congratulations! You found all 30 reasons why I love you ❤️\n\nHappy 30th Birthday ರೀ ಯಜಮಾನರೇ 💖");

window.location.href="final.html";

},500);

}

};

balloons.appendChild(balloon);

});

function closePopup(){

popup.style.display="none";

}