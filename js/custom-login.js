const form = document.querySelector("form");
const form2 = document.querySelector("#logged");

function formSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());
  console.log(dataObject);

  let name = dataObject.name;
  let email = dataObject.email;
  let password = dataObject.password;

  let loginPara = `Welcome ${name}!  You are logged in!`;

  let para = document.createElement("p");
  para.textContent = loginPara;
  const welcome = document.querySelector(".hide");
  welcome.appendChild(para);

  form.classList.add("hide");
  form2.classList.remove("hide");
}

form.addEventListener("submit", formSubmit);
