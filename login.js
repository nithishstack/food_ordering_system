  const loginText = document.querySelector(".title-text .login");
  const loginForm = document.querySelector("form.login");
  const signupForm = document.querySelector("form.signup");
  const loginBtn = document.querySelector("label.login");
  const signupBtn = document.querySelector("label.signup");
  const signupLink = document.querySelector("form .signup-link a");
  
  // Switch forms
  signupBtn.onclick = () => {
    loginForm.style.marginLeft = "-50%";
    loginText.style.marginLeft = "-50%";
  };

  loginBtn.onclick = () => {
    loginForm.style.marginLeft = "0%";
    loginText.style.marginLeft = "0%";
  };

  signupLink.onclick = () => {
    signupBtn.click();
  };

  // Signup
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let email = document.querySelector('form.signup input[placeholder="Email Address"]').value.trim();
    let password = signupForm.querySelector('input[placeholder="Password"]').value.trim();
    let confirmedPassword = signupForm.querySelector('input[placeholder="Confirm password"]').value.trim();

     if (email.startsWith("@")) {
      alert("Email should not start with '@'. Kindly enter a valid email.");
      return;
    }
    else if (email.startsWith("@gmail.com")) {
      console.log("kindly enter proper gmail");
      return;
    }
    else if (!email.endsWith("@gmail.com")) {
      alert("Kindly enter a valid Gmail address!");
      return;
    }
      else if (email === "" || password === "") {
      alert("Kindly enter all the fields");
      return;
    } else if (password !== confirmedPassword) {
      alert("Password and confirm password are not the same");
      return;
    } 
    else {
      localStorage.setItem("email", email);
      localStorage.setItem("password", password);
      alert("Account has been successfully created 🎉");
      loginBtn.click(); // Switch back to login
    }
  });

  // Login
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let email = document.querySelector('form.login input[placeholder="Email Address"]').value.trim();
    let password = loginForm.querySelector('input[placeholder="Password"]').value.trim();

    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");

    if (email === storedEmail && password === storedPassword) {
      alert("Successfully logged in!\nNow going to our homepage 😊");
      window.location.href = "website.html";
    } else {
      alert("Email or password is wrong!");
    }
  });
