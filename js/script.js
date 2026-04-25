document.addEventListener("DOMContentLoaded", () => {

  /* HOME */
  const homeText = "HARISSH";
  const splitIndex = 4;

  const main = document.getElementById("typing-main");
  const green = document.getElementById("typing-green");

  if (main && green) {
    let i = 0;

    function typeHome() {
      if (i < homeText.length) {
        if (i < splitIndex) {
          main.innerHTML += homeText[i];
        } else {
          green.innerHTML += homeText[i];
        }
        i++;
        setTimeout(typeHome, 120);
      }
    }

    setTimeout(typeHome, 300);
  }

  /* CONTACT */
  const contactText = "CONTACT";
  const contactEl = document.getElementById("contact-typing");

  if (contactEl) {
    let i = 0;

    function typeContact() {
      if (i < contactText.length) {
        contactEl.innerHTML += contactText[i];
        i++;
        setTimeout(typeContact, 120);
      }
    }

    setTimeout(typeContact, 300);
  }

  /* PORTFOLIO */
  const portfolioText = "PORTFOLIO";
  const portfolioEl = document.getElementById("portfolio-typing");

  if (portfolioEl) {
    let i = 0;

    function typePortfolio() {
      if (i < portfolioText.length) {
        portfolioEl.innerHTML += portfolioText[i];
        i++;
        setTimeout(typePortfolio, 120);
      }
    }

    setTimeout(typePortfolio, 300);
  }

  /* FORM */
  const form = document.querySelector(".contact-form");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = form.querySelector("input[type='email']").value;
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!valid) {
        alert("Enter a valid email");
        return;
      }

      const btn = form.querySelector(".send-btn");
      btn.textContent = "Sending...";

      setTimeout(() => {
        btn.textContent = "Sent ✓";
        form.reset();
      }, 800);
    });
  }

});
document.addEventListener("DOMContentLoaded", () => {

  /* FINANCIAL TYPING */
  const financialText = "FINANCIAL";
  const financialEl = document.getElementById("financial-typing");

  if (financialEl) {
    let i = 0;

    function typeFinancial() {
      if (i < financialText.length) {
        financialEl.innerHTML += financialText[i];
        i++;
        setTimeout(typeFinancial, 120);
      }
    }

    typeFinancial();
  }

  /* LAST UPDATED */
  const updatedEl = document.getElementById("last-updated");

  if (updatedEl) {
    const now = new Date();

    const formatted = now.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    updatedEl.textContent = "last updated: " + formatted;
  }

});
document.addEventListener("DOMContentLoaded", () => {

  const financialText = "FINANCIAL";
  const financialEl = document.getElementById("financial-typing");

  if (financialEl) {
    let i = 0;

    function typeFinancial() {
      if (i < financialText.length) {
        financialEl.innerHTML += financialText[i];
        i++;
        setTimeout(typeFinancial, 120);
      }
    }

  }

  const updatedEl = document.getElementById("last-updated");

  if (updatedEl) {
    const now = new Date();
    const formatted = now.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    updatedEl.textContent = "last updated: " + formatted;
  }

});
const techText = "TECHNICAL";
const techEl = document.getElementById("technical-typing");

if (techEl) {
  let i = 0;

  function typeTech() {
    if (i < techText.length) {
      techEl.innerHTML += techText[i];
      i++;
      setTimeout(typeTech, 120);
    }
  }

  typeTech();
}