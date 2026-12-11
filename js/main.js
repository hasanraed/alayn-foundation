document.getElementById("contactForm").onsubmit = function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();
    let msg = document.getElementById("formMessage");

    if (name == "" || email == "" || subject == "" || message == "") {
        msg.textContent = "يرجى ملء جميع الحقول المطلوبة.";
        msg.style.color = "red";
    } else {
        msg.textContent = "تم إرسال رسالتك بنجاح!";
        msg.style.color = "green";
        this.reset();
    }
};
