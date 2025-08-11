let AMPM = document.querySelector(".am-pm");
let toggleBtn = document.querySelector("#toggle-btn");

let toggleMode = false;
toggleBtn.addEventListener("click", function () {
  toggleMode = !toggleMode;

  toggleMode
    ? (toggleBtn.innerHTML = `<i class="fa-solid fa-toggle-on"></i>`)
    : (toggleBtn.innerHTML = `<i class="fa-solid fa-toggle-off"></i>`);

  updateClock(); // ✅ Force immediate update (fixes 1-sec delay)
});

function updateClock() {
  let date = new Date();
  document.querySelector("#seconds").textContent =
    date.getSeconds() < 10 ? `0${date.getSeconds()}` : date.getSeconds();

  document.querySelector("#Minutes").textContent =
    date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes();

  let hour = document.querySelector("#Hour");

  if (toggleMode === true) {
    hour.textContent =
      date.getHours() < 10 ? `0${date.getHours()}` : date.getHours();
    AMPM.textContent = "";
  } else if (toggleMode === false) {
    let hrs = date.getHours();
    AMPM.textContent = hrs < 12 ? `AM` : `PM`;
    hrs = hrs % 12 || 12;
    hour.textContent = hrs < 10 ? `0${hrs}` : hrs;
  }

  // Date - months
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  document.querySelector("#month").textContent = months[date.getMonth()];

  // Date - Day
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  document.querySelector("#day").textContent = days[date.getDay()];

  // Date - Numaric Date
  document.querySelector("#num-Date").textContent = date.getDate();
}

setInterval(updateClock, 1000);

updateClock();
