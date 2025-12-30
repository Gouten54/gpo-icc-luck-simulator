const DROP_RATE = 25000;
let totalSpins = 0;

function spin(times) {
  let dropped = false;

  for (let i = 0; i < times; i++) {
    totalSpins++;
    const roll = Math.floor(Math.random() * DROP_RATE) + 1;
    if (roll === 1) {
      dropped = true;
      break;
    }
  }

  document.getElementById("totalSpins").textContent = totalSpins;

  const img = document.getElementById("resultImage");
  img.style.display = "block";

  if (dropped) {
    img.src = "drop.png";
  } else {
    img.src = "cross.png";
  }
}
