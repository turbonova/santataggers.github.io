/* fade in */
document.body.style.opacity = 0;

window.onload = () => {
    document.body.style.transition = "opacity 1s";
    document.body.style.opacity = 1;
};

/* page transitions */
function goPage(page){
    document.body.style.opacity = 0;

    setTimeout(() => {
        window.location.href = page;
    },400);
}

/* music */
let playing = false;

function toggleMusic(){
    const music = document.getElementById("bgMusic");

    if(!playing){
        music.play();
        playing = true;
    } else {
        music.pause();
        playing = false;
    }
}

/* particles */
for(let i=0;i<50;i++){

    const particle = document.createElement("div");
    particle.classList.add("particle");

    particle.style.left = Math.random()*100+"vw";
    particle.style.top = Math.random()*100+"vh";

    particle.style.animationDuration =
        (Math.random()*10+5)+"s";

    particle.style.animationDelay =
        Math.random()*5+"s";

    document.body.appendChild(particle);
}