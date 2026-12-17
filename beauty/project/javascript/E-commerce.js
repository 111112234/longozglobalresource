const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const inputs = contactForm.querySelectorAll("input");
    const message = contactForm.querySelector("textarea");

    const name = inputs[0].value;
    const email = inputs[1].value;
    const phone = inputs[2].value;
    const subject = inputs[3].value;

    const text = `Hello Longoz Global Resource!

Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}

Message: ${message.value}`;

    const whatsappNumber = "234XXXXXXXXXX";

    const url = "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(text);

    window.open(url, "_blank");

});