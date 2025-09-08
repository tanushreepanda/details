// async function getLocationByIP() {
//     let res = await fetch("https://ipapi.co/json/");
//     let data = await res.json();
//     console.log(data);
    
//     let location = document.querySelector(".location")
//     location.innerHTML += `
//       <p>IP: ${data.ip}</p>
//       <p>City: ${data.city}</p>
//       <p>Region: ${data.region}</p>
//       <p>Country: ${data.country_name}</p>
//     `;
//   }

//   getLocationByIP();

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      let res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
      let data = await res.json();
      console.log(data);
      
      let location = document.querySelector(".location");
      location.innerHTML = `
        <p>City: ${data.city}</p>
        <p>State: ${data.principalSubdivision}</p>
        <p>Country: ${data.countryName}</p>
      `;
    },
    (error) => {
      console.error("Error getting location:", error);
    }
  );
} else {
  console.log("Geolocation not supported.");
}