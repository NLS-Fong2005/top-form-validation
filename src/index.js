import "./assets/styles.css"

class Index {
  constructor() {
    this.form = document.createElement("form");
    this.form.setAttribute("novalidate", "")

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