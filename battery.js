async function updateBattery() {
  let status = document.querySelector(".status");
  let batterLevel = document.querySelector("#battery-level");

  let battery = await navigator.getBattery();

  function updateLevelInfo() {
    let level = Math.round(battery.level * 100);
    batterLevel.style.width = level + "%";
    status.innerHTML = `Battery: ${level}%`;
  }

  function updateChargingInfo() {
    if (battery.charging) {
      status.innerText += " (Charging ⚡)";
    }
  }

  function updateAllBatteryInfo() {
    updateLevelInfo();
    updateChargingInfo();
  }

  updateAllBatteryInfo();

  battery.addEventListener("levelchange", updateAllBatteryInfo);
  battery.addEventListener("chargingchange", updateAllBatteryInfo);
}

updateBattery();
