let darkMode = document.querySelector(".dark_mode");
let lightMode = document.querySelector(".light_mode");
let body = document.querySelector("body");
darkMode.addEventListener('click', () => {
    body.classList.add('dark-mode');
    darkMode.classList.add("active");
    lightMode.classList.remove("active");
})
lightMode.addEventListener('click', ()=> {
    body.classList.remove('dark-mode');
    lightMode.classList.add("active");
    darkMode.classList.remove("active");
})