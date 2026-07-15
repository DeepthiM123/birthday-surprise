// Wedding photos

const photos=[

"images/1.jpeg",
"images/2.jpeg",
"images/3.jpeg",
"images/4.jpeg",
"images/5.jpeg",
"images/6.jpeg",
"images/7.jpeg",
"images/8.jpeg",
"images/9.jpg",
"images/10.jpeg",
"images/11.jpg",
"images/12.jpeg",
"images/13.jpeg",
"images/14.jpeg",
"images/15.jpeg",
"images/16.jpeg",
"images/17.jpeg",
"images/18.jpg",
"images/19.jpg",
"images/20.jpg",
"images/21.jpg",
"images/22.jpg",
"images/23.jpeg",
"images/24.jpeg",
"images/25.jpeg",
"images/26.jpeg",
"images/27.jpeg",
"images/28.jpeg",
"images/29.jpeg",
"images/30.jpeg",
];

let current=0;

const slide=document.getElementById("slide");

setInterval(()=>{

current++;

if(current>=photos.length){

current=0;

}

slide.src=photos[current];

},3000);

// Typing effect

const message="ರೀ ಯಜಮಾನರೇ... ❤️ Thank you for making every day of my life beautiful. This is our first birthday after marriage, and I promise to celebrate every birthday with the same love, laughter and happiness. I Love You Forever.";

let i=0;

function typing(){

if(i<message.length){

document.getElementById("typingText").innerHTML+=message.charAt(i);

i++;

setTimeout(typing,60);

}

}

typing();