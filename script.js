function validatePassword() {
    const password = document.getElementById("password").value;

    const lengthRule = document.getElementById("length");
    const uppercaseRule = document.getElementById("uppercase");
    const lowercaseRule = document.getElementById("lowercase");
    const numberRule = document.getElementById("number");
    const specialRule = document.getElementById("special");

    // Length check
    toggleRule(lengthRule, password.length >= 8);

    // Uppercase check
    toggleRule(uppercaseRule, /[A-Z]/.test(password));

    // Lowercase check
    toggleRule(lowercaseRule, /[a-z]/.test(password));

    // Number check
    toggleRule(numberRule, /[0-9]/.test(password));

    // Special character check
    toggleRule(specialRule, /[!@#$%^&*(),.?":{}|<>]/.test(password));
}

function toggleRule(element, condition) {
    if (condition) {
        element.classList.add("valid");
        element.classList.remove("invalid");
        element.innerHTML = "✅ " + element.textContent.slice(2);
    } else {
        element.classList.add("invalid");
        element.classList.remove("valid");
        element.innerHTML = "❌ " + element.textContent.slice(2);
    }
}
