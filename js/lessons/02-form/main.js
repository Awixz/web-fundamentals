const form = document.querySelector("#myform");
const output = document.querySelector("#output");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value;
  const age = document.querySelector("#age").value;

  console.log(name, age);
  output.textContent = `My name is ${name} and im ${age} years old.`;
});
