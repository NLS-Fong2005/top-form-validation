import "./assets/styles.css"

const form = document.querySelector("form");
form.addEventListener("submit", (event) => {

})

function loadEmailInput() {
  const label = document.createElement("label");
  label.for = "email";
  label.textContent = "Email";
  
  const input = document.createElement("input");
  input.type = "email";
  input.id = "email";
  input.name = "email";
  input.placeholder = "abc-123@example.com";

  form.appendChild(label);
  form.appendChild(input);
}

function loadCountryInput() {
  const label = document.createElement("label");
  label.htmlFor = "country";
  label.textContent = "Country";

  const input = document.createElement("input");
  input.type = "text";
  input.id = "country";
  input.name = "country";
  input.autocomplete = "country-name";

  form.appendChild(label);
  form.appendChild(input);
}

function loadPostcodeInput() {
  const label = document.createElement("label");
  label.htmlFor = "postcode";
  label.textContent = "Postal Code";

  const input = document.createElement("input");
  input.type = "text";
  input.id = "postcode";
  input.name = "postcode";
  input.autocomplete = "postal-code";

  form.appendChild(label);
  form.appendChild(input);
}

function loadPasswordInput() {
  const label = document.createElement("label");
  label.htmlFor = "password";
  label.textContent = "Password";

  const input = document.createElement("input");
  input.type = "password";
  input.id = "password";
  input.name = "password";

  form.appendChild(label);
  form.appendChild(input);
}

function loadPasswordConfirmInput() {
  const label = document.createElement("label");
  label.htmlFor = "password-confirm";
  label.textContent = "Confirm Password";

  const input = document.createElement("input");
  input.type = "password";
  input.id = "password-confirm";
  input.name = "password-confirm";

  form.appendChild(label);
  form.appendChild(input);
}

function loadSubmitButton() {
  const button = document.createElement("button");
  button.textContent = "Submit";

  form.appendChild(button);
}

loadEmailInput();
loadCountryInput();
loadPostcodeInput();
loadPasswordInput();
loadPasswordConfirmInput();
loadSubmitButton();