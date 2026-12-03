let consultationFeeText = "500"; // read from the page
let labFeeText = "250"; // read from the page
let discount = 50; // a real number in your test

console.log(`${consultationFeeText}${labFeeText}`);
let consultationFeeTextInNumber = parseInt(consultationFeeText);
//console.log(consultationFeeTextInNumber);
let labFeeTextInNumber = parseInt(labFeeText);
fixedTotal = consultationFeeTextInNumber + labFeeTextInNumber;
console.log("Fixed Total is :" + fixedTotal);

console.log(
  "consultationFeeText + discount " + parseInt(consultationFeeText) + discount,
); //after parseInt ,expected output is 550 but its displayed as 50050 so not working as expected.

console.log("consultationFeeText + discount " + consultationFeeText + discount); //50050

consultMinusDiscount = consultationFeeText - discount;
console.log("consultationFeeText - discount " + consultMinusDiscount); // expected o/p 450

let displayedTotal = "750";
let expectedTotal = 750;
if (displayedTotal === expectedTotal) {
  console.log("Results Matched");
} else {
  console.log("Results mismacthed"); //Results mismatch as not converted to Numbers.
}

if (Number(displayedTotal) === expectedTotal) {
  console.log("Results Matched after converting to Numbers"); //Results Matched after converting to Number
} else {
  console.log("Results mismacthed even after converting to Numbers");
}

let waitTimeText = "about 20 mins";
let waitTimeTextInNumber = Number(waitTimeText);
console.log(waitTimeText);
if (Number.isNaN) {
  console.log("wait time is not a valid number");
}

let copay = 0.1 + 0.2;

console.log(copay);

if (copay === 0.3) {
  console.log("copay value is 0.3");
} else {
  console.log("copay value is not 0.3");
}

if (
  copay.toFixed(2) === "0.30"
) //.toFixed(2)` returns a string, which is why we compared it within string as "0.30"
{
  console.log("copay.toFixed(2) value is 0.30");
} else {
  console.log("copay.toFixed(2) value is not 0.30");
}

//7. Store `0.1 + 0.2` in a variable called `copay`. Print it,
//print whether it `=== 0.3`, and print whether `copay.toFixed(2) === "0.30"`.
