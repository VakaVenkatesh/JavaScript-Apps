//validation logic for login form
function validateLogin() {
  //request data gathering logic
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let regex = /[a-z][A-Z]/;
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

  return true;
}
