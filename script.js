
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("studentForm");

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const fields = form.querySelectorAll("input, select");

        const name = fields[0].value.trim();
        const age = fields[1].value;
        const parent = fields[2].value.trim();
        const phone = fields[3].value.trim();
        const level = fields[4].value;

        const message = `SK CHESS ACADEMY
NEW STUDENT REGISTRATION

Student Name: ${name}
Age: ${age}
Parent Name: ${parent}
Contact Number: ${phone}
Chess Level: ${level}

Location: Chengalpattu`;

        const whatsappURL =
            "https://wa.me/919344198655?text=" +
            encodeURIComponent(message);

        window.location.href = whatsappURL;

    });

});
