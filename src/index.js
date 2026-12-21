import "./assets/styles.css"
import { validity } from "./modules/validity.js";

class Index {
  constructor() {
    this.formIsValid = false;
    this.validators = [];
    this.form = document.createElement("form");
    this.form.setAttribute("novalidate", "")
    this.form.addEventListener("submit", (event) => {
      this.validators.forEach((validate) => validate());

      if (!this.form.reportValidity()) {
        event.preventDefault();
      }
    })

    this.form.addEventListener("focusout", (event) => {
      event.target.classList.toggle("invalid", !event.target.validity.valid);
    });

    this.form.addEventListener("invalid", (event) => {
      event.target.classList.add("invalid");
    }, true);

    this.createFormElement();
    this.loadEmailInput();
    this.loadCountryInput();
    this.loadPostcodeInput();
    this.loadPasswordInput();
    this.loadPasswordConfirmInput();
    this.loadSubmitButton();
  }

  createFormElement() {
    const body = document.querySelector("body");

    body.appendChild(this.form)
  }

  loadEmailInput() {
    const label = document.createElement("label");
    label.for = "email";
    label.textContent = "Email";

    const input = document.createElement("input");
    input.type = "email";
    input.id = "email";
    input.name = "email";
    input.placeholder = "abc-123@example.com";

    const validate = () => {
      if (validity.isEmpty(input.value)) {
        input.setCustomValidity("Email address is required.");
      }

      else if (!validity.validEmail(input.value)) {
        input.setCustomValidity("A valid email is required.");
      }

      else {
        input.setCustomValidity("");
      }
    };
    input.addEventListener("blur", validate);
    this.validators.push(validate);

    this.form.appendChild(label);
    this.form.appendChild(input);
  }

  loadCountryInput() {
    const label = document.createElement("label");
    label.htmlFor = "country";
    label.textContent = "Country";

    const input = document.createElement("input");
    input.type = "text";
    input.id = "country";
    input.name = "country";
    input.autocomplete = "country-name";

    const validate = () => {
      if (validity.isEmpty(input.value)) {
        input.setCustomValidity("Country is required.");
      }
      else if (validity.containsNumerics(input.value) || validity.containsSpecials(input.value)) {
        input.setCustomValidity("Country must contain letters only.");
      }
      else {
        input.setCustomValidity("");
      }
    };
    input.addEventListener("blur", validate);
    this.validators.push(validate);

    this.form.appendChild(label);
    this.form.appendChild(input);
  }

  loadPostcodeInput() {
    const label = document.createElement("label");
    label.htmlFor = "postcode";
    label.textContent = "Postal Code";

    const input = document.createElement("input");
    input.type = "text";
    input.id = "postcode";
    input.name = "postcode";
    input.autocomplete = "postal-code";

    const validate = () => {
      if (validity.isEmpty(input.value)) {
        input.setCustomValidity("Postcode is required.");
      }
      else if (validity.containsAlphabet(input.value) || validity.containsSpecials(input.value)) {
        input.setCustomValidity("Country must contain letters only.");
      }
      else {
        input.setCustomValidity("");
      }
    };
    input.addEventListener("blur", validate);
    this.validators.push(validate);

    this.form.appendChild(label);
    this.form.appendChild(input);
  }

  loadPasswordInput() {
    const label = document.createElement("label");
    label.htmlFor = "password";
    label.textContent = "Password";

    const input = document.createElement("input");
    input.type = "password";
    input.id = "password";
    input.name = "password";

    const validate = () => {
      if (validity.isEmpty(input.value)) {
        input.setCustomValidity("Password is required.");
      }
      else {
        input.setCustomValidity("");
      }
    };
    input.addEventListener("blur", validate);
    this.validators.push(validate);

    this.form.appendChild(label);
    this.form.appendChild(input);
  }

  loadPasswordConfirmInput() {
    const label = document.createElement("label");
    label.htmlFor = "password-confirm";
    label.textContent = "Confirm Password";

    const input = document.createElement("input");
    input.type = "password";
    input.id = "password-confirm";
    input.name = "password-confirm";

    const validate = () => {
      if (validity.isEmpty(input.value)) {
        input.setCustomValidity("Confirm password is required.");
      }
      else if (!validity.passwordsMatch(input.value)) {
        input.setCustomValidity("Passwords do not match");
      }
      else {
        input.setCustomValidity("");
      }
    };
    input.addEventListener("blur", validate);
    this.validators.push(validate);

    this.form.appendChild(label);
    this.form.appendChild(input);
  }

  loadSubmitButton() {
    const button = document.createElement("button");
    button.textContent = "Submit";

    this.form.appendChild(button);
  }
}

const index = new Index();