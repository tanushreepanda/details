function updateClock() {
    let hours = document.querySelector(".hour");
    let minutes = document.querySelector(".minute");
    let seconds = document.querySelector(".second");
    let timeFormate = document.querySelector("#time_formate-container");

    let date = new Date();
    hours.innerHTML = (date.getHours() < 10 ? "0" : "") + date.getHours();
    minutes.innerHTML = (date.getMinutes() < 10 ? "0" : "") + date.getMinutes();
    seconds.innerHTML = (date.getSeconds() < 10 ? "0" : "") + date.getSeconds();
    timeFormate.innerHTML = (date.getHours() >= 12) ? "PM" : "AM";
    setTimeout(updateClock, 1000);
}
updateClock();