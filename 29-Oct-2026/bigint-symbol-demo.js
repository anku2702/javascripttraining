let MAX_SAFE_INTEGER = 9007199254740991;
let BIG_SAFE_INTEGER = 9007199254740991n;
console.log("MAX_SAFE_INTEGER is " + MAX_SAFE_INTEGER);
console.log("MAX_SAFE_INTEGER +1 is " + (MAX_SAFE_INTEGER + 1));
console.log("MAX_SAFE_INTEGER +2 is " + (MAX_SAFE_INTEGER + 2));
console.log("BIGINT_MAX_SAFE_INTEGER +1 is " + (BIG_SAFE_INTEGER + 1n));
console.log("BIGINT_MAX_SAFE_INTEGER +2 is " + (BIG_SAFE_INTEGER + 2n));
console.log("Type of a BigInt value is " + typeof BIG_SAFE_INTEGER);

let sym1 = "labResultId";
let sym2 = "labResultId";
if (sym1 === sym2) {
  console.log("Type of sym1 is " + typeof sym1);
  console.log("sym1 description is " + sym1);
  console.log("sym2 description is" + sym2);
}
