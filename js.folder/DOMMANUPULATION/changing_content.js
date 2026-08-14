const page = document.getElementById("page-title");
console.log("getElementById result:",page);
console.log("it's page:", page.textContent);

page.textContent = "hello wolrd hafar";
console.log(page.textContent);

const describtion = document.getElementById("description");
const bolttext = "<strong> real bolt text </strong> now";
describtion.innerHTML = bolttext;

const cad = document.getElementById("card");
const hx = "<h1>hey how you</h>, <p> the system is corrupted </p>";
cad.innerHTML = hx;

const username = document.getElementById("user-name-input");
// console.log("getElementByid:", username);
console.log("it's username:", username.textContent);
console.log(username.value);

username.value = "err"





