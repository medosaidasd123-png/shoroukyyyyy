// Start Website

function startJourney(){

    document.getElementById("intro").style.display="none";

    document.getElementById("main").classList.remove("hidden");


    let music = document.getElementById("music");

    music.play();

}





// Music Button

function toggleMusic(){

    let music = document.getElementById("music");


    if(music.paused){

        music.play();

    }

    else{

        music.pause();

    }

}







// Gifts Messages


function openGift(number){


let text="";



if(number === 1){

text = 
`


عارفة إيه أكتر حاجة بحبها؟
 انك طيبه اوي يعني حتى لو مدايقه مني مش بتقفلي كلام غير لما نبقى كويسين ومش بتحبي تزعليني
`;

}



if(number === 2){

text =

`

انتي مش بس تحفهههه

انتي عندك طريقة غريبة تخلي الواحد ميزعلش منك مهما عملتي انتي جميله اوي بجد يشروق

ولا عينك اللي بتخليني انسى كل همومي وكل مشاكلي 

او ضحكتك ولا صوتك اللي اليوم مش بيعدي غير لما بسمعه وببقى مبسوط اوي

`;

}




if(number === 3){

text =

`
❤️ My Favorite Thing
مفيش حاجه معينه والله بحبك كلك على بعضك كده بس لو حاجه واحده ممكن ابقى بحبها اوي اكيد عيونك
بحبك يا كوتي 🤍

`;

}

if(number === 4){

let music = document.getElementById("music");

music.play();

text = `

<h2>🎵 Our Song</h2>

<p>
الأغنية دي ليها مكان خاص عندي...
عشان انتي اللي قايلالي عليها ولما بسمعها بفتكرك انتي وبفتكر ضحكتك معرفش لييي
</p>

<br>

<button onclick="toggleMusic()">

⏸️ Pause / ▶️ Play

</button>

`;

}

document.getElementById("popupText").innerHTML=text;


document.getElementById("popup").style.display="flex";


}




function closePopup(){

document.getElementById("popup").style.display="none";

}








// Counter


let startDate =
new Date("2025-10-26T16:00:00");



function updateCounter(){


let now = new Date();


let difference =
now - startDate;



let days =
Math.floor(
difference /
(1000*60*60*24)
);



let hours =
Math.floor(
(difference /
(1000*60*60)) % 24
);



let minutes =
Math.floor(
(difference /
(1000*60)) % 60
);



let seconds =
Math.floor(
(difference /
1000) % 60
);




document.getElementById("days").innerHTML=days;


document.getElementById("hours").innerHTML=hours;


document.getElementById("minutes").innerHTML=minutes;


document.getElementById("seconds").innerHTML=seconds;



}




setInterval(updateCounter,1000);


updateCounter();
function toggleMusic(){

let music = document.getElementById("music");

if(music.paused){

    music.play();

}

else{

    music.pause();

}

}