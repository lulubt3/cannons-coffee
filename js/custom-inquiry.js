const inquiryForm = document.querySelector("form");
const thanksForm = document.querySelector("form2");

function inquirySubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObj = Object.fromEntries(data.entries());
  console.log(dataObj);
  inquiryForm.reset();

  let name = dataObj.name;
  let email = dataObj.email;
  let phone = dataObj.phone;
  let comments = dataObj.comments;
  let flavor = dataObj.flavor;
  let interest = dataObj.interest;

  let thankYou = `Thank you ${name}! We appreciate your interest in ${interest}. Your favorite coffee flavor is ${flavor} and your comments are ${comments}. We will soon contact you at ${email} or ${phone}.`;

  let para = document.createElement("p");
  para.textContent = thankYou;
  const thanksAgain = document.querySelector(".hide");
  thanksAgain.appendChild(para);

  inquiryForm.classList.add("hide");
  form2.classList.remove("hide");
}

inquiryForm.addEventListener("submit", inquirySubmit);
