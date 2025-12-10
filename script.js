// change screen
function showScreen(id) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add("active");
  }
}

// button function HTML 
function goTo(id) {
  showScreen(id);
}

// choose zone S / T / A / R
let selectedZone = null;
let userName = "";

// call when selecting zone in seat map
function selectZone(el) {
  document.querySelectorAll(".zone-btn").forEach((btn) => {
    btn.classList.remove("selected");
  });

  el.classList.add("selected");
  selectedZone = el.getAttribute("data-zone"); // ได้ S / T / A / R

  document.getElementById("selectedZoneText").textContent = selectedZone;
  const continueBtn = document.getElementById("continueToConfirmBtn");
  continueBtn.disabled = false;
  continueBtn.onclick = () => goTo("screen-confirm");
}

//  Book → Ticket
function goToTicket() {
  const nameInput = document.getElementById("nameInput");
  userName = nameInput.value.trim() || "Guest";

  document.getElementById("ticketName").textContent = userName;
  document.getElementById("ticketZone").textContent = selectedZone || "-";

  goTo("screen-ticket");
}


function downloadTicketAsImage() {
  const ticketElement = document.getElementById("ticket");

  html2canvas(ticketElement, {
    scale: 2,
    useCORS: true,
  }).then((canvas) => {
    const link = document.createElement("a");
    link.download = `5stars-ticket-${userName || "guest"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
}


window.addEventListener("DOMContentLoaded", () => {
  // homescreen
  showScreen("screen-home");

  // zone buttons
  document.querySelectorAll(".zone-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectZone(btn));
  });

  // download button
  const downloadBtn = document.getElementById("downloadTicketBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", downloadTicketAsImage);
  }
});
