const lidhjet = document.querySelectorAll(".div1 nav a");
const mesazhi = document.getElementById("mesazhi");

lidhjet.forEach(function (link) {
    link.addEventListener("click", function () {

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


let index = 0;

function moveGallery(direction) {
    const track = document.getElementById("galleryTrack");
    const images = track.querySelectorAll("img");

    let visible = window.innerWidth <= 768 ? 1 : 3;
    let max = images.length - visible;

    index += direction;

    if (index > max) index = 0;
    if (index < 0) index = max;

    let width = images[0].offsetWidth + 20;

    track.style.transform = `translateX(-${index * width}px)`;
}
const form = document.getElementById("contactForm");
        const formMessage = document.getElementById("formMessage");

        form.addEventListener("submit", function(event) {
            event.preventDefault();

            formMessage.textContent =
                "Thank you! Your message has been received.";

            formMessage.style.color = "green";

            form.reset();
        });
         let dhomaZgjedhur = "";
        let cmimiDhoma = 0;

        const bookingSection = document.getElementById("bookingSection");
        const checkIn = document.getElementById("checkIn");
        const checkOut = document.getElementById("checkOut");
        const totalPrice = document.getElementById("totalPrice");

        function hapRezervimin(emri, cmimi) {

            dhomaZgjedhur = emri;
            cmimiDhoma = cmimi;

            document.getElementById("selectedRoom").textContent =
                "You selected: " + emri;

            document.getElementById("roomPrice").textContent =
                "Price: €" + cmimi + " per night";

            document.getElementById("bookingMessage").textContent = "";

            bookingSection.style.display = "block";

            bookingSection.scrollIntoView({
                behavior: "smooth"
            });

            llogaritCmimin();
        }

        function llogaritCmimin() {

            const hyrja = new Date(checkIn.value);
            const dalja = new Date(checkOut.value);

            const netet = (dalja - hyrja) / (1000 * 60 * 60 * 24);

            if (checkIn.value && checkOut.value && netet > 0) {

                const totali = netet * cmimiDhoma;

                totalPrice.textContent =
                    "Total Price: €" + totali;

            } else {

                totalPrice.textContent = "Total Price: €0";

            }
        }

        checkIn.addEventListener("change", function() {

            checkOut.min = checkIn.value;

            if (checkOut.value && checkOut.value <= checkIn.value) {
                checkOut.value = "";
            }

            llogaritCmimin();

        });

        


