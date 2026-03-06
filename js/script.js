const select = document.getElementById("countrySelect");
const timeBox = document.getElementById("time");
const cntryName = document.getElementById("name-country")

let zonesData = [];

const fetchData = (url) => {
  fetch(url)
    .then(res => res.json())
    .then(data => {
      zonesData = data.zones;
      let options = `<option value="">Choose country</option>`;

      zonesData.forEach(item => {
        options += `
          <option value="${item.zoneName}">
            ${item.countryName} — ${item.zoneName}
          </option>
        `;
      });
      select.innerHTML = options;

    })
    .catch(err => console.error(err));
};

fetchData("http://api.timezonedb.com/v2.1/list-time-zone?key=CC4WH6JIP19F&format=json");

let interval;

select.addEventListener("change", () => {
  clearInterval(interval); 

  const zone = select.value;

  if (!zone) {
    timeBox.textContent = "";
    cntryName.textContent = "";
    return;
  }
  timeBox.style.backgroundColor = "#0C0D1D";

  const selectedOption = select.options[select.selectedIndex].text;
  cntryName.textContent = selectedOption.split(" — ")[0];

  interval = setInterval(() => {
    timeBox.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      timeStyle: "medium"
    }).format(new Date());
  }, 1000);
}) ;


document.querySelector('.box-1').style.display = "none";
document.querySelector('.wave-container').style.display = "none";

setInterval(() => {
  document.querySelector('.box-1').style.display = "flex";
  document.querySelector('.box-1').style.flexDirection = "column";
  document.querySelector('.wave-container').style.display = "flex";
  document.querySelector('h1').style.display = "none";
}, 5000);





// function startClocks() {
//   const clocks = document.querySelectorAll(".clock");
//   clocks.forEach(clock => {
//     let ts = Number(clock.dataset.ts);
//     setInterval(() => {
//       clock.textContent =
//         new Date(ts * 1000).toLocaleTimeString();
//       ts++;
//     }, 1000);
//   });
// }

// oxunaqlı saat

