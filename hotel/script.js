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


// SHOW / HIDE PASSWORD

const passwordButtons = document.querySelectorAll(".show-password");

passwordButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const inputId = button.getAttribute("data-target");
        const passwordInput = document.getElementById(inputId);

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            button.textContent = "Hide Password";
        } else {
            passwordInput.type = "password";
            button.textContent = "Show Password";
        }

    });

});


// REGISTER

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const emri = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const guestType = document.getElementById("guestType").value;

        const gender = document.querySelector('input[name="gender"]:checked').value;

        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            message.style.color = "red";
            return;
        }

        let users = JSON.parse(localStorage.getItem("hotelUsers")) || [];

        const ekziston = users.find(function(user) {
            return user.email === email;
        });

        if (ekziston) {
            message.textContent = "This email is already registered!";
            message.style.color = "red";
            return;
        }

        const user = {
            name: emri,
            email: email,
            password: password,
            guestType: guestType,
            gender: gender
        };

        users.push(user);

        localStorage.setItem("hotelUsers", JSON.stringify(users));

        message.textContent = "Registration successful! You can now login.";
        message.style.color = "green";

        registerForm.reset();

    });

}


// LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        let users = JSON.parse(localStorage.getItem("hotelUsers")) || [];

        const user = users.find(function(u) {
            return u.email === email && u.password === password;
        });

        if (user) {

            const userInfo = {
                name: user.name,
                email: user.email
            };

            localStorage.setItem("loggedInUser", JSON.stringify(userInfo));

            if (document.getElementById("rememberMe").checked) {
                localStorage.setItem("rememberedEmail", email);
            } else {
                localStorage.removeItem("rememberedEmail");
            }

            message.textContent = "Login successful! Welcome " + user.name;
            message.style.color = "green";

            setTimeout(function() {
                window.location.href = "faqe1.html";
            }, 1000);

        } else {

            message.textContent = "Incorrect email or password!";
            message.style.color = "red";

        }

    });

}



