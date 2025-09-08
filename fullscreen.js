let fullscreenBtn = document.querySelector(".fullscreen");
let closeFullscreenBtn = document.querySelector(".fullscreenOff");
fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        fullscreenBtn.classList.add("active");
        fullscreenBtn.style.display="none";
        closeFullscreenBtn.style.display = "block";
    }
    
});
closeFullscreenBtn.addEventListener('click', ()=> {
    document.exitFullscreen();
    fullscreenBtn.classList.remove("active");
    fullscreenBtn.style.display="block";
    closeFullscreenBtn.style.display = "none";
})