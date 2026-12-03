"use strict";

let accountHolder = "Meera Joshi"; // variable name should be camel case,so made the changes
let secondAccountId = "ACC-305"; // variable name should not start with number,so made the changes
let accountBalance = 15000;

accountBalance = 20000; // with "use strict" ReferenceError: acountBalance is not defined errror is displayed,without "use strict" it wont throw any error.

console.log("Holder:", accountHolder);
console.log("Second account:", secondAccountId);
console.log("Balance:", accountBalance);
