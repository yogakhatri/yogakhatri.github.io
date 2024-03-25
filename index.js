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

function changeReadMoreToReadLess_1() {
  const read_more_1 = document.getElementById("read-more-1");
  const innerText = read_more_1.innerText;
  if (innerText === "Read More") {
    read_more_1.innerText = "Read Less";
  } else {
    read_more_1.innerText = "Read More";
  }
}

function changeReadMoreToReadLess_2() {
  const read_more_2 = document.getElementById("read-more-2");
  const innerText = read_more_2.innerText;
  if (innerText === "Read More") {
    read_more_2.innerText = "Read Less";
  } else {
    read_more_2.innerText = "Read More";
  }
}

function changeReadMoreToReadLess_3() {
  const read_more_3 = document.getElementById("read-more-3");
  const innerText = read_more_3.innerText;
  if (innerText === "Read More") {
    read_more_3.innerText = "Read Less";
  } else {
    read_more_3.innerText = "Read More";
  }
}

function changeReadMoreToReadLess_4() {
  const read_more_4 = document.getElementById("read-more-4");
  const innerText = read_more_4.innerText;
  if (innerText === "Read More") {
    read_more_4.innerText = "Read Less";
  } else {
    read_more_4.innerText = "Read More";
  }
}
