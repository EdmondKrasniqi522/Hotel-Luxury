const lidhjet = document.querySelectorAll(".div1 nav a");
const mesazhi = document.getElementById("mesazhi");

lidhjet.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        mesazhi.textContent = "Welcome to Luxury Hotel - " + link.textContent;

        mesazhi.style.color = "gold";
        mesazhi.style.textAlign = "center";
        mesazhi.style.fontSize = "20px";
        mesazhi.style.marginTop = "20px";
    });
});


function zgjidhDhomen(emri, cmimi) {

    const rezultati = document.getElementById("rezultati");

    rezultati.textContent =
        "You selected: " + emri +
        " - Price: " + cmimi + "€ per night.";

}
