// Snippet A
let branchCode = "MUM-01";
if (true) {
  let branchCode = "PUN-02";
  console.log("Inside:", branchCode);
}
console.log("Outside:", branchCode); // outside: MUM-01

// Snippet B
function showServiceFee() {
  console.log("Fee before:", serviceFee); // undefined
  var serviceFee = 250;
  console.log("Fee after:", serviceFee); //fee after : 250
}
showServiceFee();

// Snippet C
function checkLimitWithVar() {
  if (true) {
    var dailyLimit = 50000;
  }
  console.log("Limit with var:", dailyLimit); //Limit With var: 50000
}
checkLimitWithVar();

// Snippet D
function checkLimitWithLet() {
  if (true) {
    let dailyLimit = 50000;
  }
  console.log("Limit with let:", dailyLimit);
}
checkLimitWithLet();
