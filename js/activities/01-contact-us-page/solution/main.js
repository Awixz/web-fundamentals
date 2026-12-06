const form = document.querySelector("#contact-form");
const confirmation = document.querySelector("#confirmation");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  document.querySelector("#sent-email").textContent =
    document.querySelector("#email").value;
  document.querySelector("#sent-message").textContent =
    document.querySelector("#message").value;

  form.hidden = true;
  confirmation.hidden = false;
});
