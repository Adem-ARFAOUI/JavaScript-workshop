// -------- create some variables and print them
// let num = 5;
// var mystr = "John";
// console.log(num);
// console.log(mystr);
// const pi_val = 3.147
// console.log(pi_val)

// --------  create and call function which prints any value that is input to it
// function printMyInput(user_input) {
//     console.log("The parameter passed is " + user_input)
// }
// printMyInput(9)
// printMyInput("John")

// --------  create and call function which prints any value that is input to it with ES6 syntax
// let printMyInputES6 = (user_input) => {
//   console.log(user_input);
// };
// printMyInputES6(9);
// printMyInputES6("John");

// --------  create and call function which prints any value that is input to it with ES6 syntax with the short way
// let printMyInputES6Short = user_input => console.log(user_input)
// printMyInputES6Short(9)
// printMyInputES6Short("John")

// -------- Arithmetic operators :
// console.log("5 + 3 = ", 5 + 3)
// console.log("7 - 3 = ", 7 - 3)
// console.log("8 * 2 = ", 8 * 2)
// console.log("27 / 3 = ", 27 / 3)
// console.log("4 to the power of 3 = ", 4 ** 3)
// console.log("19 mod 4 = ", 19 % 4)

// console.log("5 + 3 = ", 5 + 3)
// console.log("5 + \"3\" = ", 5 + "3")
// console.log("5 + 5 + \"3\" = ", 5 + 5 + "3")
// console.log("\"3\" + 5 + 5 = ", "3" + 5 + 5)
// console.log("5 + 5 + \"3\" + 5 = ", 5 + 5 + "3" + 5)

// -------- Assignment operators :
// x = 5;
// console.log("Old value of x: ", x);
// x += 3;
// console.log("New value of x: ", x);

// y = 5;
// console.log("Old value of y: ", y);
// y -= 3;
// console.log("New value of y: ", y);

// a = 6;
// console.log("Old value of a: ", a);
// a *= 3;
// console.log("New value of a: ", a);

// b = 6;
// console.log("Old value of b: ", b);
// b /= 3;
// console.log("New value of b: ", b);

// c = 6;
// console.log("Old value of c: ", c);
// c %= 3;
// console.log("New value of c: ", c);

// d = 6;
// console.log("Old value of d: ", d);
// d **= 3;
// console.log("New value of d: ", d);

// ---------- Comparison Operators :
//Checking equality of 5 (number type) and 5 (string type)
// console.log("5=='5' ", 5=='5')
// console.log("5==='5' ", 5==='5')
// console.log("5===5 ", 5===5)

// console.log("5 != 5 ", 5 !== 5)
// console.log("5 != 6 ", 5 != 6)
// console.log("5 != '5' ", 5 !== '5')

// console.log("5 > 2 ", 5 > 2)
// console.log("5 > 7 ", 5 > 7)
// console.log("5 > 5 ", 5 > 5)

// console.log("5 < 7 ", 5 < 7)
// console.log("5 < 2 ", 5 < 2)
// console.log("5 < 5 ", 5 < 5)

// console.log("5 >= 5 ", 5 >= 5 )
// console.log("5 <= 5 ", 5 <= 5 )

// --------- Logical Operators :
// var raining = false
// var cloudy = true

// console.log("It is raining: ", raining)
// console.log("It is cloudy: ", cloudy)

// console.log("It is raining AND cloudy: ", raining && cloudy)
// console.log("It is raining OR cloudy: ", raining || cloudy)
// console.log("It is not raining: ", !raining)
// console.log("It is not cloudy: ", !cloudy)

// ---------- Conditional Statements :
//Accept a input from the user. If it is a number, print the multiplication table for the number. Else print the input and the length of the input.
// let user_input = prompt("Enter a value");
// //Check if the user did not input anything
// if (!user_input) {
//   console.log("You did not input anything");
// }
// //Check if the user input is not a number
// else if (isNaN(user_input)) {
//   console.log("Your input is ", user_input);
//   console.log("The length of your input is ", user_input.length);
// }
// //The only option remaining is that the input is a number
// else {
//   console.log(user_input, " X 1 = ", user_input * 1);
//   console.log(user_input, " X 2 = ", user_input * 2);
//   console.log(user_input, " X 3 = ", user_input * 3);
//   console.log(user_input, " X 4 = ", user_input * 4);
//   console.log(user_input, " X 5 = ", user_input * 5);
//   console.log(user_input, " X 6 = ", user_input * 6);
//   console.log(user_input, " X 7 = ", user_input * 7);
//   console.log(user_input, " X 8 = ", user_input * 8);
//   console.log(user_input, " X 9 = ", user_input * 9);
//   console.log(user_input, " X 10 = ", user_input * 10);
// }

// -------- Loops :
// ---- For loop :
//Accept a input from the user. If it is a number print the multiplication table for the number.
// let user_input = prompt("Enter a number");
// //Check if the user input is a number
// if (!isNaN(user_input)) {
//   //Using for loop for the repetitive statement
//   for (let i = 0; i < 10; i++) {
//     console.log(user_input, " X ", i, " = ", user_input * i);
//   }
// }

// ----- While loops :
//The code below is to find the length of the words the user is entering. The loop will go on and on until the user chooses not to continue by pressing 'n'
// let do_more = true;

// while (do_more) {
//   //Accept a input from the user.
//   let user_input = prompt("Enter a word");
//   //Check if the user input is not a number and then print the length of the input
//   if (isNaN(user_input)) {
//     console.log("Length of the word you entered is " + user_input.length);
//   } else {
//     console.log("You entered a number. Only words are allowed");
//   }
//   let should_continue = prompt("Do you want to continue. Press n to stop");

//   if (should_continue === "n") {
//     do_more = false;
//   }
// }
