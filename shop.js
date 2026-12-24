
// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", function () {
    nav.classList.toggle("open");

    menuToggle.innerHTML = nav.classList.contains("open")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});


// AI ASSISTANT DEMO
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

chatForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const message = chatInput.value.trim();

    if (message === "") return;

    addMessage(message, "user");

    chatInput.value = "";

    setTimeout(function () {
        const reply = getReply(message);
        addMessage(reply, "bot");
    }, 500);
});

function addMessage(text, type) {
    const message = document.createElement("div");

    message.className =
        type === "user" ? "user-message" : "bot-message";

    message.textContent = text;

    chatMessages.appendChild(message);
}

function getReply(message) {
    const text = message.toLowerCase();

    if (text.includes("study") || text.includes("learn")) {
        return "Create a study plan, focus on one subject, and take short breaks. Good luck!";
    }

    if (text.includes("money") || text.includes("save")) {
        return "Track your expenses, set a monthly savings goal, and avoid unnecessary spending.";
    }

    if (text.includes("health")) {
        return "Try to drink enough water, sleep well, and stay active every day.";
    }

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to NEXORA. How can I help you?";
    }

    return "Great question! Start with a small goal and take one step at a time. You can do it!";
}


// LEARNING TRACKER
let hours = 6;

const hoursLabel = document.getElementById("hoursLabel");
const learningProgress = document.getElementById("learningProgress");

document.getElementById("addHour").addEventListener("click", function () {

    if (hours < 10) {
        hours++;
    }

    hoursLabel.textContent = hours + " / 10 Hours";
    learningProgress.style.width = (hours * 10) + "%";
});


// FINANCE TRACKER
let budget = 1250;

const budgetValue = document.getElementById("budgetValue");

document.getElementById("expenseBtn").addEventListener("click", function () {

    if (budget >= 50) {
        budget -= 50;
    }

    budgetValue.textContent = "$" + budget.toLocaleString("en-US");

    if (budget === 0) {
        alert("Your demo budget has reached zero!");
    }
});


// HEALTH TRACKER
let water = 3;

const waterCount = document.getElementById("waterCount");
const waterProgress = document.getElementById("waterProgress");

document.getElementById("waterBtn").addEventListener("click", function () {

    if (water < 8) {
        water++;
    }

    waterCount.textContent = water + " / 8 Glasses";
    waterProgress.style.width = (water / 8 * 100) + "%";

    if (water === 8) {
        alert("Great! You reached your daily demo goal!");
    }
});


// CONTACT FORM DEMO
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("formFeedback").textContent =
        "Thank you " + name + "! Your demo message is ready.";

    contactForm.reset();
});
