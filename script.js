
const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;

    if (!/^[0-9]{10}$/.test(phone)) {
        document.getElementById("message").textContent =
            "Please enter a valid 10-digit mobile number.";
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        document.getElementById("message").textContent =
            "Please select today or a future date.";
        return;
    }

    document.getElementById("message").textContent =
        "Thank you " + name +
        "! Your pickup request has been submitted successfully.";

    form.reset();
});
