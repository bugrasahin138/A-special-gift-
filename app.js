const hero = document.getElementById("hero");
const chapter1 = document.getElementById("chapter1");

const startButton = document.getElementById("startButton");
const music = document.getElementById("music");

startButton.addEventListener("click",()=>{

    music.play().catch(()=>{});

    hero.style.opacity="0";

    setTimeout(()=>{

        hero.style.display="none";

        chapter1.style.display="block";

        startStory();

    },1000);

});function startStory(){

    const story = document.getElementById("story");
    const photoSection = document.getElementById("photoSection");
    const nextArea = document.querySelector(".nextArea");
const final = document.getElementById("final");
    nextArea.style.opacity = "0";

    setTimeout(()=>{

        story.style.opacity="0";

    },2000);

    setTimeout(()=>{

        story.style.display="none";

        photoSection.classList.add("show");

    },3500);

    setTimeout(()=>{

        nextArea.style.opacity="1";

    },5000);

}const chapter1Next = document.getElementById("chapter1Next");
const chapter2 = document.getElementById("chapter2");


chapter1Next.addEventListener("click",()=>{

    chapter1.style.display="none";

    chapter2.style.display="block";

    startStory2();

});const chapter2Next = document.getElementById("chapter2Next");

function startStory2(){

    const story2 = document.getElementById("story2");
    const photoSection2 = document.getElementById("photoSection2");

    const nextAreas = document.querySelectorAll(".nextArea");

    nextAreas[1].style.opacity="0";

    setTimeout(()=>{

        story2.style.opacity="0";

    },2000);

    setTimeout(()=>{

        story2.style.display="none";

        photoSection2.classList.add("show");

    },3500);

    setTimeout(()=>{

        nextAreas[1].style.opacity="1";

    },5000);

}const chapter3 = document.getElementById("chapter3");
const chapter3Next = document.getElementById("chapter3Next");

chapter2Next.addEventListener("click",()=>{

    chapter2.style.display="none";

    chapter3.style.display="block";

    startStory3();

});

function startStory3(){

    const story3 = document.getElementById("story3");
    const photoSection3 = document.getElementById("photoSection3");

    const nextAreas = document.querySelectorAll(".nextArea");

    nextAreas[2].style.opacity="0";

    setTimeout(()=>{

        story3.style.opacity="0";

    },2000);

    setTimeout(()=>{

        story3.style.display="none";

        photoSection3.classList.add("show");

    },3500);

    setTimeout(()=>{

        nextAreas[2].style.opacity="1";

    },5000);

}const chapter4 = document.getElementById("chapter4");
const chapter4Next = document.getElementById("chapter4Next");

chapter3Next.addEventListener("click",()=>{

    chapter3.style.display="none";

    chapter4.style.display="block";

    startStory4();

});

function startStory4(){

    const story4 = document.getElementById("story4");
    const photoSection4 = document.getElementById("photoSection4");

    const nextAreas = document.querySelectorAll(".nextArea");

    nextAreas[3].style.opacity="0";

    setTimeout(()=>{

        story4.style.opacity="0";

    },2000);

    setTimeout(()=>{

        story4.style.display="none";

        photoSection4.classList.add("show");

    },3500);

    setTimeout(()=>{

        nextAreas[3].style.opacity="1";

    },5000);

}const memories=document.getElementById("memories");
const letter = document.getElementById("letter");
const counter = document.getElementById("counter");
const letterNext = document.getElementById("letterNext");
const counterNext = document.getElementById("counterNext");
const loveCounter = document.getElementById("loveCounter");

chapter4Next.addEventListener("click",()=>{

    chapter4.style.display="none";

    memories.style.display="block";

    startMemories();

});const photos=[

"images/photo5.jpeg",
"images/photo6.jpeg",
"images/photo7.jpeg",
"images/photo8.jpeg",
"images/photo9.jpeg",
"images/photo10.jpeg",
"images/photo11.jpeg",
"images/photo12.jpeg",
"images/photo13.jpeg",
"images/photo14.jpeg",
"images/photo15.jpeg",
"images/photo16.jpeg",
"images/photo17.jpeg",
"images/photo18.jpeg",
"images/photo19.jpeg",
"images/photo20.jpeg"

];

const texts=[

"Her fotoğraf ayrı bir gülümseme... ❤️",
"Seninle geçen her gün çok güzel... ❤️",
"Bu anı hiç unutmayacağım... ❤️",
"İyi ki sen... ❤️",
"Birlikte geçen her gün ayrı bir hediye... ❤️",
"Yanında olduğum her an huzur buluyorum... ❤️",
"Gülüşün en sevdiğim manzara... ❤️",
"İyi ki yollarımız kesişmiş... ❤️",
"Her anımız kalbimde saklı... ❤️",
"Seninle hayat çok daha güzel... ❤️",
"Mutluluk seninle anlam kazandı... ❤️",
"En güzel tesadüf sensin... ❤️",
"Her bakışında yeniden âşık oluyorum... ❤️",
"Anılarımız hiç bitmesin... ❤️",
"Birlikte nice güzel günlere... ❤️",
"Seni çok seviyorum... ❤️"

];

function startMemories(){

    const img = document.getElementById("memoryPhoto");
    const text = document.getElementById("memoryText");

    let index = 0;

    img.src = photos[0];
    text.innerHTML = texts[0];

    const memoryInterval = setInterval(()=>{

        index++;

        if(index >= photos.length){

clearInterval(memoryInterval);

memories.style.display="none";

letter.style.display="block";

            return;

        }

        img.classList.add("fadeOut");

        setTimeout(()=>{

            img.src = photos[index];
            text.innerHTML = texts[index];

            img.classList.remove("fadeOut");
            img.classList.add("fadeIn");

        },500);

    },3500);

}letterNext.addEventListener("click",()=>{

    letter.style.display="none";

    counter.style.display="block";

    startCounter();

});function startCounter(){

    const startDate = new Date("2026-02-13T00:00:00");

    setInterval(()=>{

        const now = new Date();

        const diff = now - startDate;

        const days = Math.floor(diff / (1000*60*60*24));

        const hours = Math.floor(diff / (1000*60*60));

        const minutes = Math.floor(diff / (1000*60));

        const seconds = Math.floor(diff / 1000);

        loveCounter.innerHTML = `
            ❤️ ${days} Gün<br><br>

            ❤️ ${hours.toLocaleString()} Saat<br><br>

            ❤️ ${minutes.toLocaleString()} Dakika<br><br>

            ❤️ ${seconds.toLocaleString()} Saniye
        `;

    },1000);

}counterNext.addEventListener("click",()=>{

    counter.style.display="none";

    final.style.display="block";

});