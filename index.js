function showAndHideMenu() {
  const myLinks = document.getElementById("myLinks");
  if (myLinks.style.display === "block") {
    myLinks.style.display = "none";
  } else {
    myLinks.style.display = "block";
  }
}

function openDialer() {
  const phoneNumber = "123456789";
  window.location.href = "tel:" + phoneNumber;
}

function openWhatsApp() {
  const phoneNumber = "123456789"; // Replace this with the desired phone number
  const message = "Hello!"; // Optional: Replace this with your desired message
  const whatsappURL =
    "whatsapp://send?phone=" +
    phoneNumber +
    "&text=" +
    encodeURIComponent(message);
  window.location.href = whatsappURL;
}
