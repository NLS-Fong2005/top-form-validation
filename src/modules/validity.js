class Validity {
  constructor() {}

  validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.(com|net|org)$/i.test(email);
  }

  containsAlphabet(input) {}
  containsNumerics(input) {}
  containsSpecials(input) {}
}

export const validity = new Validity();