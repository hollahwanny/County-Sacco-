const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const loanForm = document.querySelector("#loan-form");
const memberForm = document.querySelector("#member-form");
const contactForm = document.querySelector("#contact-form");
const loanResult = document.querySelector("#loan-result");
const memberMessage = document.querySelector("#member-message");
const contactMessage = document.querySelector("#contact-message");

const moneyFormatter = new Intl.NumberFormat("en-KE", {
  style: "currency",
  currency: "KES",
  maximumFractionDigits: 0
});

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

if (loanForm) {
  loanForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const amount = Number(document.querySelector("#amount").value);
    const annualRate = Number(document.querySelector("#rate").value);
    const months = Number(document.querySelector("#months").value);

    if (!amount || !annualRate || !months || amount <= 0 || annualRate <= 0 || months <= 0) {
      loanResult.textContent = "Please enter valid loan details.";
      return;
    }

    const monthlyRate = annualRate / 100 / 12;
    const monthlyPayment = amount * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
    const totalRepayment = monthlyPayment * months;
    const totalInterest = totalRepayment - amount;

    loanResult.innerHTML = `
      Monthly repayment: <strong>${moneyFormatter.format(monthlyPayment)}</strong><br>
      Total repayment: <strong>${moneyFormatter.format(totalRepayment)}</strong><br>
      Estimated interest: <strong>${moneyFormatter.format(totalInterest)}</strong>
    `;
  });
}

if (memberForm) {
  memberForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.querySelector("#full-name").value.trim();
    const nationalId = document.querySelector("#national-id").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const ward = document.querySelector("#ward").value;
    const memberType = document.querySelector("#member-type").value;

    if (!fullName || !nationalId || !phone || !ward || !memberType) {
      memberMessage.textContent = "Please complete all membership fields.";
      return;
    }

    memberMessage.textContent = `Thank you, ${fullName}. Your ${memberType.toLowerCase()} request has been received.`;
    memberForm.reset();
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.querySelector("#contact-name").value.trim();
    const email = document.querySelector("#contact-email").value.trim();
    const message = document.querySelector("#contact-message-field").value.trim();

    if (!fullName || !email || !message) {
      contactMessage.textContent = "Please complete all contact fields.";
      return;
    }

    contactMessage.textContent = `Thanks, ${fullName}. Your message has been received and we will respond soon.`;
    contactForm.reset();
  });
}

const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    loginMessage.textContent = "Login demo successful. A real system would verify these details from a database.";
    loginForm.reset();
  });
}
