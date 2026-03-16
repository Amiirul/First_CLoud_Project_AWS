function submitForm(event) {
  event.preventDefault();
  alert("Thank you! Your message has been submitted.");
  document.querySelector("form").reset();
  return false;
}