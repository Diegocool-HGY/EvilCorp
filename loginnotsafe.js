const form = document.getElementById("form");

form.addEventListener("submit", function (event) {
  //Ser till att hemsidan inte uppdateras
  event.preventDefault();

  const name = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  console.log(name);
  console.log(password);

  if(name == "test" && password == "hej123"){
    window.location.href = "inloggad.html?namn=" + encodeURIComponent(name);
  }
  else{
    alert("Fel användarnamn eller lösenord");
  }
  
})