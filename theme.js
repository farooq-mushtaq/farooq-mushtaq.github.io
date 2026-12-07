
document.addEventListener("DOMContentLoaded", function () {

    // انتخاب دکمه حالت شب و روز
    const themeButton = document.getElementById("themeButton");

    // خواندن حالت ذخیره‌شده
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    // تنظیم نوشته دکمه
    function updateButton() {
        if (!themeButton) return;

        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "🌙 حالت شب";
        } else {
            themeButton.textContent = "☀️ حالت روز";
        }
    }

    updateButton();

    // تغییر حالت با کلیک
    if (themeButton) {
        themeButton.addEventListener("click", function () {

            document.body.classList.toggle("light-mode");

            const currentTheme =
                document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

            localStorage.setItem("theme", currentTheme);

            updateButton();
        });
    }

});
