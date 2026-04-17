// Update epoch time display
function updateEpochTime() {
  const el = document.getElementById("epoch-time");
  if (el) {
    el.textContent = Date.now();
  }
}

// Set immediately on load, then refresh every 1000ms
updateEpochTime();
setInterval(updateEpochTime, 1000);
