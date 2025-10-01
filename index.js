document.addEventListener("DOMContentLoaded", function () {
  // Grab references with correct IDs
  const firstNamer = document.getElementById("f_name");
  const lastNamer = document.getElementById("l_name");
  const emailer = document.getElementById("e_mail");
  const passworder = document.getElementById("p_word");

  const fNameErrorNode = document.getElementById("firstNameError");
  const lNameErrorNode = document.getElementById("lastNameError");
  const emailErrorNode = document.getElementById("emailError");
  const passwordErrorNode = document.getElementById("passwordError");
  const congratsNode = document.getElementById("congrats");

  // Optional: clear errors initially
  function clearErrors() {
    fNameErrorNode.textContent = "";
    lNameErrorNode.textContent = "";
    emailErrorNode.textContent = "";
    passwordErrorNode.textContent = "";
    congratsNode.textContent = "";
  }

  // Validation function
  window.validateForm = function () {
    clearErrors();

    let isValid = true;

    // First Name validation
    if (!firstNamer.value.trim()) {
      fNameErrorNode.textContent = "First Name cannot be empty!";
      isValid = false;
    }

    // Last Name validation
    if (!lastNamer.value.trim()) {
      lNameErrorNode.textContent = "Last Name cannot be empty!";
      isValid = false;
    }

    // Email validation
    const emailValue = emailer.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValue || !emailPattern.test(emailValue)) {
      emailErrorNode.textContent = "Looks like this is not an email";
      isValid = false;
    }

    // Password validation
    const passwordValue = passworder.value;
    if (!passwordValue) {
      passwordErrorNode.textContent = "Password cannot be empty";
      isValid = false;
    } else if (passwordValue.length < 8) {
      passwordErrorNode.textContent = "Password should not be less than 8 characters";
      isValid = false;
    }

    if (isValid) {
      congratsNode.textContent=("You have successfully registered!!");
      alert("YOU ARE IN !!! :)")
      return true;
    } else {
      return false;
    }
  };
});

firstNameError.style.color = "red";
lastNameError.style.color= "red";
emailError.style.color = "red";
passwordError.style.color = "red";
congrats.style.color = "green";
