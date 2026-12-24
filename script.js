
const starterCode = {
    html: `<div class="demo-card">
  <span class="tag">HELLO, DEVELOPER</span>
  <h1>Build something<br><span>awesome.</span></h1>
  <p>Your ideas deserve to become real.</p>
  <button onclick="sayHello()">Let's go →</button>
</div>`,

    css: `* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #f3f1ff;
  font-family: Arial, sans-serif;
}

.demo-card {
  width: min(340px, 90%);
  padding: 34px;
  border-radius: 22px;
  background: white;
  text-align: center;
  box-shadow: 0 20px 50px #4b3b8a20;
}

.tag {
  color: #8b6cff;
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: bold;
}

h1 { color: #202039; line-height: 1.15; }
h1 span { color: #8b6cff; }
p { color: #85859a; font-size: 13px; }

button {
  border: 0;
  border-radius: 9px;
  padding: 12px 20px;
  background: #8b6cff;
  color: white;
  cursor: pointer;
}`,

    js: `function sayHello() {
  alert("You just made your first interaction!");
}`
};

// EDITOR ELEMENTS

const codeInput = document.getElementById("codeInput");
const lineNumbers = document.getElementById("lineNumbers");
const previewFrame = document.getElementById("previewFrame");

const tabs = document.querySelectorAll(".editor-tab");

let activeLanguage = "html";
let xp = 120;


// UPDATE LINE NUMBERS

function updateLineNumbers() {

    const count = codeInput.value.split("\n").length;

    lineNumbers.innerHTML = Array.from(
        { length: count },
        (_, index) => index + 1
    ).join("<br>");

}


// LOAD CODE

function loadEditor(language) {

    activeLanguage = language;

    tabs.forEach(tab => {
        tab.classList.toggle(
            "active",
            tab.dataset.lang === language
        );
    });

    codeInput.value = starterCode[language];

    updateLineNumbers();

}


// RUN CODE

function runPreview() {

    const html = activeLanguage === "html"
        ? codeInput.value
        : starterCode.html;

    const css = activeLanguage === "css"
        ? codeInput.value
        : starterCode.css;

    const js = activeLanguage === "js"
        ? codeInput.value
        : starterCode.js;

    const documentContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>${css}</style>
        </head>

        <body>
            ${html}

            <script>
                ${js.replace(/<\/script/gi, "<\\/script")}
            <\/script>
        </body>
        </html>
    `;

    previewFrame.srcdoc = documentContent;

    showToast("Your preview has been updated!");

}


// SWITCH TABS

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        loadEditor(tab.dataset.lang);

    });

});


// EDITOR INPUT

codeInput.addEventListener("input", updateLineNumbers);


// TAB KEY SUPPORT

codeInput.addEventListener("keydown", event => {

    if (event.key === "Tab") {

        event.preventDefault();

        const start = codeInput.selectionStart;
        const end = codeInput.selectionEnd;

        codeInput.setRangeText(
            "  ",
            start,
            end,
            "end"
        );

        updateLineNumbers();

    }

    if (
        (event.ctrlKey || event.metaKey) &&
        event.key === "Enter"
    ) {
        runPreview();
    }

});


// RUN BUTTON

document.getElementById("runCode")
    .addEventListener("click", runPreview);


// RESET BUTTON

document.getElementById("resetCode")
    .addEventListener("click", () => {

        loadEditor(activeLanguage);

        showToast("Starter code restored.");

    });


// TOAST MESSAGE

const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2400);

}


// LEARNING PATH BUTTONS

document.querySelectorAll("[data-track]")
    .forEach(button => {

        button.addEventListener("click", () => {

            showToast(
                button.dataset.track +
                " learning path selected. Let's keep going!"
            );

        });

    });


// CHALLENGE MODAL

const modal = document.getElementById("challengeModal");

const answerInput = document.getElementById("challengeAnswer");

const feedback = document.getElementById("answerFeedback");


// OPEN MODAL

document.getElementById("openChallenge")
    .addEventListener("click", () => {

        modal.classList.add("open");

        answerInput.value = "";

        feedback.textContent = "";

        answerInput.focus();

    });


// CLOSE MODAL

document.getElementById("closeModal")
    .addEventListener("click", () => {

        modal.classList.remove("open");

    });


// CLOSE WHEN CLICKING OUTSIDE

modal.addEventListener("click", event => {

    if (event.target === modal) {

        modal.classList.remove("open");

    }

});


// CHECK ANSWER

function checkChallenge() {

    const answer = answerInput.value
        .replace(/\s/g, "")
        .toLowerCase();

    if (["a+b", "b+a"].includes(answer)) {

        feedback.textContent =
            "Correct! Great work — 50 XP added to your profile.";

        feedback.style.color = "#67d9ae";

        if (!sessionStorage.getItem("codeverseChallengeDone")) {

            xp += 50;

            document.getElementById("pointsCount")
                .textContent = xp;

            sessionStorage.setItem(
                "codeverseChallengeDone",
                "true"
            );

        }

    } else {

        feedback.textContent =
            "Not quite. Try using the + operator to add both values.";

        feedback.style.color = "#ffad70";

    }

}


// CHECK BUTTON

document.getElementById("checkAnswer")
    .addEventListener("click", checkChallenge);


// ENTER TO CHECK

answerInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        checkChallenge();

    }

});


// DARK AND LIGHT MODE

document.getElementById("themeToggle")
    .addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const icon = document.querySelector("#themeToggle i");

        icon.className =
            document.body.classList.contains("light-theme")
            ? "fa-solid fa-sun"
            : "fa-regular fa-moon";

    });


// MOBILE MENU

document.getElementById("menuToggle")
    .addEventListener("click", () => {

        document.getElementById("navLinks")
            .classList.toggle("open");

    });


// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll("#navLinks a")
    .forEach(link => {

        link.addEventListener("click", () => {

            document.getElementById("navLinks")
                .classList.remove("open");

        });

    });


// INITIALIZE PROJECT

loadEditor("html");

runPreview();
    ath