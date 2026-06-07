let hour = document.querySelector(".hour");
let min = document.querySelector(".min");
let sec = document.querySelector(".sec");

let deg = 6;
setInterval(clockHandler, 1000);
function clockHandler() {
  let d = new Date();
  let h = d.getHours() * 30;
  let m = d.getMinutes() * deg;
  let s = d.getSeconds() * deg;

  hour.style.transform = `rotateZ(${h + m / 12}deg)`;
  min.style.transform = `rotateZ(${m}deg)`;
  sec.style.transform = `rotateZ(${s}deg)`;
}

const theme = document.getElementById("theme");
const clockContainer = document.querySelector(".clockContainer");
document.querySelector(".btn").addEventListener("click", () => {
  if (theme.style.color === "black") {
    theme.style.color = "green";
    clockContainer.style.boxShadow = "inset  2px 2px 110px 20px black";
  } else {
    theme.style.color = "black";
    clockContainer.style.boxShadow = "inset  2px 2px 110px 20px yellow";
  }
});
