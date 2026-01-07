//validation logic for signup form
function validateSignup() {
  //request data gathering logic
  let username = document.getElementById("user").value;
  let password = document.getElementById("pass").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let mobileNumber = document.getElementById("mobileNumber").value;
  let email = document.getElementById("mail").value;
  let mailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let mobregex = /^[0-9]{10}$/;
  let regex = /^(?=.*[a-z])(?=.*[A-Z]).+$/;
  //validation logic
  if (username == "") {
    alert("Please enter a username.");
    return false;
  }
  if (password == "") {
    alert("Please enter a password.");
    return false;
  }
  if (password.length < 8 || password.length > 12) {
    alert(
      "Password must be at least 8 characters long and no more than 12 characters."
    );
    return false;
  }
  if (!regex.test(password)) {
    alert(
      "Password must contain at least one lowercase letter and one uppercase letter."
    );
    return false;
  }
  if (confirmPassword == "" || confirmPassword != password) {
    alert("Passwords do not match.");
    return false;
  }
  if (mobileNumber.length != 10 || !mobregex.test(mobileNumber)) {
    alert("Please enter a valid 10-digit mobile number.");
    return false;
  }
  if (email == "") {
    alert("Please enter an email address.");
    return false;
  }
  return true;
}
