document.getElementById("contact-form-NO").addEventListener("submit", function (e) {
    e.preventDefault(); // отключаем стандартное поведение формы

    let formData = new FormData(this);

    let services = JSON.parse(sessionStorage.getItem("services")) || [];
    formData.append("services", services.join(", "));
    formData.append('services', ', najem-okazjonalny');
    formData.append('page sent', 'najem-okazjonalny');
    
    fetch("https://formsubmit.co/ajax/koshelevtarget@gmail.com", {
        method: "POST",
        body: formData
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotify("Form submitted successfully ✅");
                this.reset();
            } else {
                showNotify("Error sending ❌", true);
            }
        })
        .catch(error => {
            console.error("Error:", error);
            showNotify("Error sending ❌", true);
        });
});

// функция для показа уведомления
function showNotify(message, isError = false) {
    const notify = document.getElementById("notify");
    notify.textContent = message;
    notify.classList.toggle("error", isError);
    notify.style.display = "block";

    setTimeout(() => {
        notify.style.display = "none";
    }, 5000);
}