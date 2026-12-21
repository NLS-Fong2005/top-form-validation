class Validity {
  validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.(com|net|org)$/i.test(email);
  }

  containsAlphabet(input) {
    return /[A-Za-z]/.test(input);
  }

  containsNumerics(input) {
    return /\d/.test(input);
  }

  containsSpecials(input) {
    return /[^A-Za-z0-9\s]/.test(input);
  }

  isEmpty(input) {
    return input.length === 0;
  }

  passwordsMatch(input) {
    const passwordValue = document.getElementById("password").value;

    return input === passwordValue;

  }
}

export const validity = new Validity();