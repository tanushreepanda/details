const device = document.querySelector(".device");
const mobile = document.querySelector(".mobile");
const desktop = document.querySelector(".desktop");

  function updateDeviceMode() {
    if (window.innerWidth <= 768) {
      mobile.style.fill = "blue";
    } else {
        mobile.style.fill = "grey";
      desktop.style.fill = "blue";
    }
  }

  updateDeviceMode();


window.addEventListener("resize", updateDeviceMode);