function icrement () {
    var count = document.getElementById("value")
    var count= count.innerText++;
     var count = count++
 
   
}





function decrement () {
      var count = document.getElementById("value")
var count= count.innerText--;
 
}

function reset () {
    var count = document.getElementById("value")
    var count = count.innerText=0
}

function checkNumber() {
  const num = document.getElementById("numberInput").value;
  const result = document.getElementById("result");

  if (num === "") {
    result.innerHTML = "Please enter a number!";
    result.style.color = "red";
    return;
  }

  let evenOdd = (num % 2 === 0) ? "Even Number" : "Odd Number";

  let isPrime = true;

  if (num <= 1) {
    isPrime = false;
  } else {
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }
  }

  let primeResult = isPrime ? "Prime Number" : "Not a Prime Number";

  result.style.color = "green";
  result.innerHTML = `${evenOdd} <br> ${primeResult}`;
}


//password//
const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click", function () {
  const type = password.getAttribute("type") === "password" ? "text" : "password";
  password.setAttribute("type", type);

  // icon change
  this.classList.toggle("fa-eye");
  this.classList.toggle("fa-eye-slash");
});
