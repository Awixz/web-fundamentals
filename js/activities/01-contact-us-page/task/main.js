
const form = document.querySelector("#contact-form");

const confirmation = document.querySelector("#confirmation");

form.addEventListener("submit", (event) => {

  event.preventDefault();

  const email = document.querySelector("#email").value;
  const message = document.querySelector("#message").value;

  document.querySelector("#sent-email").textContent = email;

  document.querySelector("#sent-message").textContent = message;

  form.hidden = true;

  confirmation.hidden = false;

});
