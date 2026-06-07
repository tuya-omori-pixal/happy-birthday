const gift = document.getElementById("gift");
const letter = document.getElementById("letter");
const music = document.getElementById("music");
const message = document.getElementById("message");

let opened = false;

const text =
`Wishing you an awesome year filled with success, happiness, and unforgettable moments.

May every challenge become a victory, every dream become reality, and every day bring something worth smiling for.

Stay strong. Stay legendary.

from tuya`;

gift.addEventListener("click", () => {

    if(opened) return;
    opened = true;

    gift.classList.add("open");
    letter.classList.add("show");

    music.play().catch(()=>{});

    createConfetti();
    typeWriter();
});

/* TYPEWRITER */

let i = 0;

function typeWriter(){

    function write(){

        if(i < text.length){
            message.innerHTML += text.charAt(i);
            i++;
            setTimeout(write, 85);
        }
    }

    write();
}

/* SPARKLES */

const particles = document.getElementById("particles");

for(let i=0;i<120;i++){

    const p = document.createElement("div");

    p.classList.add("sparkle");

    p.style.left = Math.random()*100+"vw";
    p.style.top = Math.random()*100+"vh";

    p.style.animationDelay =
    Math.random()*3+"s";

    particles.appendChild(p);
}

/* BALLOONS */

const balloons = document.getElementById("balloons");

for(let i=0;i<12;i++){

    const b = document.createElement("div");

    b.classList.add("balloon");

    const colors = [
        "#ff00ff",
        "#00ffff",
        "#ff3399",
        "#66ffff"
    ];

    b.style.background =
    colors[Math.floor(Math.random()*colors.length)];

    b.style.left =
    Math.random()*100+"vw";

    b.style.animationDuration =
    (10 + Math.random()*10)+"s";

    balloons.appendChild(b);
}

/* CONFETTI */

function createConfetti(){

    const container =
    document.getElementById("confetti");

    const colors = [
        "#ff00ff",
        "#00ffff",
        "#ffff00",
        "#ff3399",
        "#ffffff"
    ];

    for(let i=0;i<250;i++){

        const c =
        document.createElement("div");

        c.classList.add("confetti");

        c.style.left =
        Math.random()*100+"vw";

        c.style.background =
        colors[Math.floor(Math.random()*colors.length)];

        c.style.animationDelay =
        Math.random()*2+"s";

        c.style.opacity =
        Math.random();

        container.appendChild(c);

        setTimeout(()=>{
            c.remove();
        },5000);
    }
}