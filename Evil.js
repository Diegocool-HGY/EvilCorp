const params = new URLSearchParams(window.location.search);

const namn = params.get("namn");

const text = document.getElementById("välkommen");

text.textContent = "Hyr något " + namn + "!";