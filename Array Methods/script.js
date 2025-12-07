// ----------------------- forEach method example :
// function sendWelcomeEmail(userEmail) {
//   document.getElementById(
//     "afficher"
//   ).innerHTML += `<p>Welcome email sent to ${userEmail}</p>`;
// }

// const users = [
//   { name: "Alice", email: "alice@example.com" },
//   { name: "Bob", email: "bob@example.com" },
//   { name: "Charlie", email: "charlie@example.com" },
// ];

// users.forEach((user) => {
//   sendWelcomeEmail(user.email);
// });

// ----------------------- map method example :
// function productsPrice(product) {
//   document.getElementById(
//     "afficher"
//   ).innerHTML += `<p>Product: ${product.name}, Price: $${product.price}</p>`;
// }
// const products = [
//   { name: "Laptop", price: 1000 },
//   { name: "Phone", price: 500 },
//   { name: "Tablet", price: 300 },
// ];
// products.map((product) => {
//   productsPrice(product);
// });

// ----------------------- filter method example :
// const products = [
//   { name: "Laptop", price: 1000 },
//   { name: "Phone", price: 500 },
//   { name: "Tablet", price: 300 },
//   { name: "Monitor", price: 200 },
//   { name: "Keyboard", price: 50 },
// ];

// const minPrice = 100;
// const maxPrice = 500;

// function ProductMedium(product, minPrice, maxPrice) {
//   return products.filter((product) => product.price >= minPrice && product.price <= maxPrice
//   );
// }
// const filteredProducts = ProductMedium(products, minPrice, maxPrice);
// filteredProducts.forEach((product) => {
//   document.getElementById(
//     "afficher"
//   ).innerHTML += `<p>Product: ${product.name}, Price: $${product.price}</p>`;
// });

// ----------------------- reduce method example :
// const orderPrices = [50, 30, 25, 40, 15];
// const totalPrice = orderPrices.reduce((total, price) => total + price, 0);
// document.getElementById(
//   "afficher"
// ).innerHTML = `<p>Total Order Price: $${totalPrice}</p>`;

// ----------------------- find method example :
// const employees = [
//   {
//     id: 1,
//     name: "adem",
//     contactDetails: "sallery is 5000£",
//     role: "Full-stack developer",
//     designation: "work in IT departement",
//     experiance: "5 years",
//   },
//   {
//     id: 2,
//     name: "samar",
//     contactDetails: "sallery is 5000£",
//     role: "cyber Sec",
//     designation: "work in Sec departement",
//     experiance: "4 years",
//   },
//   {
//     id: 3,
//     name: "maram",
//     contactDetails: "sallery is 4000£",
//     role: "psycology",
//     designation: "work in lead team departement",
//     experiance: "5 years",
//   },
//   {
//     id: 4,
//     name: "zaineb",
//     contactDetails: "sallery is 3000£",
//     role: "Biology",
//     designation: "work in biology departement",
//     experiance: "4 years",
//   },
//   {
//     id: 5,
//     name: "imen",
//     contactDetails: "sallery is 4500£",
//     role: "comptability expert",
//     designation: "work in RH departement",
//     experiance: "4 years",
//   },
// ];
// const employee = employees.find((e) => e.id === 2);
// document.getElementById(
//   "afficher"
// ).innerHTML = `<div>Your wanted Profile is : <table border="1" style="width: 300px; text-align: center;">
// <tr><th>${employee.name}</th></tr>
// <tr><th>${employee.contactDetails}</th></tr>
// <tr><th>${employee.role}</th></tr>
// <tr><th>${employee.designation}</th></tr>
// <tr><th>${employee.experiance}</th></tr></table>
//  </div> <br>`;

// ----------------------- getElementById + getElementByName Exemple:
// document.getElementById("afficher").innerHTML = "hii";
// document.getElementsByName("aff")[1].value = "adem";

// ----------------------- parentNode Exmeple:
// let name = document.getElementById("MyParag").parentNode.nodeName;
// document.getElementById("demo").innerHTML = name;
// parentNode property returns the parent node of an element or node.
// The parentNode property is read-only.

// ----------------------- firstChild + insertBefore + prepend + setAttribute + appendChild Exmeple :
// let nouveau = document.createElement("p");
// nouveau.setAttribute(
//   "style",
//   "color:red; background-color:yellow ; font-size: 30px"
// );
// nouveau.setAttribute("id", "adoum");
// nouveau.textContent = "Je suis un nouveau paragraphe";
// let parent = document.getElementById("parent");
// let PremierEnfant = parent.firstChild; // firstChild : retourne le tout PREMIER enfant du parent
// parent.insertBefore(nouveau, PremierEnfant); // insertBefore : ajouter un élement avant un élement présis .
// parent.appendChild(nouveau); // insert as a last element
// parent.prepend(nouveau); : insert as a first element

// ----------------------- appendChild Exemple:
// var newPara = document.createElement("p");
// var newText = document.createTextNode("Hello, Im Adem");
// newPara.appendChild(newText);
// document.body.appendChild(newPara);

// ----------------------- replaceChild Exemple :
// let input = document.createElement("input");
// input.type = "Number";

// let bouton = document.getElementById("btn");
// let parent = bouton.parentNode;

// parent.replaceChild(input, bouton);

//------------------------ windows exemples :
// function descendre() {
//   window.scrollTo({
//     top: 0,
//     behavior: "smooth",
//   });
// }
// window.onload(alert("hello"));
