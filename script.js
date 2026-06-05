const steps = document.querySelectorAll(".step");
const circles = document.querySelectorAll(".step-circle");
const nextBtns = document.querySelectorAll(".next-btn");
const prevBtns = document.querySelectorAll(".prev-btn");

const progressBar = document.getElementById("progressBar");
const toast = document.getElementById("toast");
const form = document.getElementById("multiStepForm");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

let currentStep = 0;

function showToast(message) {


toast.innerText = message;

toast.classList.add("show");

setTimeout(() => {
    toast.classList.remove("show");
}, 3000);


}

function updateCircles() {


circles.forEach((circle, index) => {

    circle.classList.remove(
        "active",
        "completed"
    );

    if (index < currentStep) {

        circle.innerHTML =
            '<i class="fas fa-check"></i>';

        circle.classList.add(
            "completed"
        );

    } else {

        circle.innerHTML = index + 1;

    }

    if (index === currentStep) {

        circle.classList.add(
            "active"
        );

    }

});


}

function showStep(index) {


steps.forEach(step => {
    step.classList.remove("active");
});

steps[index].classList.add("active");

progressBar.style.width =
    ((index + 1) / steps.length) * 100 + "%";

updateCircles();

localStorage.setItem(
    "currentStep",
    index
);

if (index === 3) {
    generateSummary();
}


}

function validateStep() {


const inputs =
    steps[currentStep]
    .querySelectorAll("input");

for (let input of inputs) {

    if (input.value.trim() === "") {

        showToast(
            "Please fill all fields."
        );

        input.focus();

        return false;
    }

}

// STEP 1 EMAIL VALIDATION

if (currentStep === 0) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        !emailPattern.test(
            email.value
        )
    ) {

        showToast(
            "Enter a valid email address."
        );

        email.focus();

        return false;
    }

}

// STEP 2 PHONE VALIDATION

if (currentStep === 1) {

    const phonePattern =
        /^[0-9]+$/;

    if (
        !phonePattern.test(
            phone.value
        )
    ) {

        showToast(
            "Phone number should contain only digits."
        );

        phone.focus();

        return false;
    }

}

// STEP 3 PASSWORD VALIDATION

if (
    currentStep === 2 &&
    confirmPassword
) {

    if (
        password.value !==
        confirmPassword.value
    ) {

        showToast(
            "Passwords do not match."
        );

        confirmPassword.focus();

        return false;
    }

}

return true;


}

nextBtns.forEach(btn => {


btn.addEventListener(
    "click",
    () => {

        if (!validateStep())
            return;

        currentStep++;

        showStep(currentStep);

    }
);


});

prevBtns.forEach(btn => {


btn.addEventListener(
    "click",
    () => {

        currentStep--;

        showStep(currentStep);

    }
);


});

function generateSummary() {


document.getElementById(
    "summary"
).innerHTML = `


<p><b>Name:</b> ${name.value}</p>

<p><b>Email:</b> ${email.value}</p>

<p><b>Phone:</b> ${phone.value}</p>

<p><b>City:</b> ${city.value}</p>

<p><b>Username:</b> ${username.value}</p>

`;

}

document
.querySelectorAll("input")
.forEach(input => {


    input.addEventListener(
        "input",
        saveData
    );

});


function saveData() {


const data = {

    name: name.value,
    email: email.value,
    phone: phone.value,
    city: city.value,
    username: username.value,
    password: password.value,

    confirmPassword:
        confirmPassword
            ? confirmPassword.value
            : ""

};

localStorage.setItem(
    "formData",
    JSON.stringify(data)
);


}

window.addEventListener(
"load",
() => {


    const savedData =
        JSON.parse(
            localStorage.getItem(
                "formData"
            )
        );

    if (savedData) {

        name.value =
            savedData.name || "";

        email.value =
            savedData.email || "";

        phone.value =
            savedData.phone || "";

        city.value =
            savedData.city || "";

        username.value =
            savedData.username || "";

        password.value =
            savedData.password || "";

        if (confirmPassword) {

            confirmPassword.value =
                savedData.confirmPassword || "";

        }

    }

    const savedStep =
        localStorage.getItem(
            "currentStep"
        );

    if (savedStep) {

        currentStep =
            parseInt(savedStep);

        showStep(currentStep);

    }

}


);

const strengthBar =
document.getElementById(
"strengthBar"
);

const strengthText =
document.getElementById(
"strengthText"
);

password.addEventListener(
"input",
() => {


    const val =
        password.value;

    let strength = 0;

    if (val.length >= 6)
        strength++;

    if (/[A-Z]/.test(val))
        strength++;

    if (/[0-9]/.test(val))
        strength++;

    if (/[^A-Za-z0-9]/.test(val))
        strength++;

    const widths =
        ["0%", "25%", "50%", "75%", "100%"];

    const texts =
        [
            "Weak",
            "Weak",
            "Medium",
            "Strong",
            "Very Strong"
        ];

    const colors =
        [
            "red",
            "orange",
            "gold",
            "green",
            "darkgreen"
        ];

    strengthBar.style.width =
        widths[strength];

    strengthBar.style.background =
        colors[strength];

    strengthText.innerText =
        texts[strength];

}


);

form.addEventListener(
"submit",
e => {


    e.preventDefault();

    document.getElementById(
        "successModal"
    ).style.display = "flex";

    localStorage.clear();

}


);

document
.getElementById(
"closeModal"
)
.addEventListener(
"click",
() => {


        document.getElementById(
            "successModal"
        ).style.display = "none";

        form.reset();

        currentStep = 0;

        showStep(currentStep);

    }
);


showStep(currentStep);

document
.getElementById(
"themeToggle"
)
.addEventListener(
"click",
() => {


        document.body.classList.toggle(
            "dark"
        );

    }
);
