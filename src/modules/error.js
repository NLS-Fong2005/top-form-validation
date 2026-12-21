class Error {
  highlightInvalid(element) {
    element.classList.add("invalid");
  }

  removeInvalidClass(element) {
    element.classList.remove("invalid");
  }
}

export const error = new Error();