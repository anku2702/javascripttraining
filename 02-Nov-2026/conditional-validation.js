//Exercise 1: Customer Email Validation
let email = "customer@examplebank.com";

if (email.includes("@" && ".")) {
  console.log("valid email");
} else {
  console.log("Invalid email id");
}

let email2 = "notanemail";
if (email2.includes("@" && " .")) {
  console.log("valid email");
} else {
  console.log("Invalid email id");
}

let email3 = "missing@domain";
if (email2.includes("@" && " .")) {
  console.log("valid email");
} else {
  console.log("Invalid email id");
}

//Exercise 2: Transaction Status Categorizer
let transactionStatus1 = "Approved";

if (transactionStatus1 == "Approved") {
  console.log("Transaction approved");
} else if (transactionStatus1 == "DECLINED") {
  console.log("Transaction declined - contact your bank");
} else if (transactionStatus1 == "PENDING") {
  console.log(`"Transaction pending"`);
} else {
  console.log(`"Unknown transaction status"`);
}

let transactionStatus2 = "DECLINED";

if (transactionStatus2 == "Approved") {
  console.log("Transaction approved");
} else if (transactionStatus2 == "DECLINED") {
  console.log("Transaction declined - contact your bank");
} else if (transactionStatus2 == "PENDING") {
  console.log(`"Transaction pending"`);
} else {
  console.log(`"Unknown transaction status"`);
}

let transactionStatus3 = "Missing";

if (transactionStatus3 == "Approved") {
  console.log("Transaction approved");
} else if (transactionStatus3 == "DECLINED") {
  console.log("Transaction declined - contact your bank");
} else if (transactionStatus3 == "PENDING") {
  console.log(`"Transaction pending"`);
} else {
  console.log(`"Unknown transaction status"`);
}

//Exercise 3: Online Banking Password Strength Checker
let portalPassword = "Bank@1";

if (portalPassword.length < 6) {
  console.log('"Weak password - too short"');
} else if (portalPassword.length < 8) {
  console.log("Medium password strength");
} else if (portalPassword.length > 10) {
  console.log("Strong password");
}

let portalPassword2 = "Bank@1234567";

if (portalPassword2.length < 6) {
  console.log('"Weak password - too short"');
} else if (portalPassword2.length < 8) {
  console.log("Medium password strength");
} else if (portalPassword2.length > 10) {
  console.log("Strong password");
}

let portalPassword3 = "Bank@";

if (portalPassword3.length < 6) {
  console.log('"Weak password - too short"');
} else if (portalPassword3.length < 8) {
  console.log("Medium password strength");
} else if (portalPassword3.length > 10) {
  console.log("Strong password");
}

//Exercise 4: Loan Risk Score Grading
let score1 = 92;

if (score1 >= 90) {
  console.log(`"Grade: A (Excellent)"`);
} else if (score1 >= 80 && score1 < 90) {
  console.log(`"Grade: B (Good)"`);
} else if (score1 >= 70 && score1 < 80) {
  console.log(`"Grade: C (Average)"`);
} else if (score1 >= 60 && score1 < 70) {
  console.log(`"Grade: D (Pass)"`);
} else {
  console.log(`"Grade: F (Fail)"`);
}

let score2 = 80.01;

if (score2 >= 90) {
  console.log(`"Grade: A (Excellent)"`);
} else if (score2 >= 80 && score2 < 90) {
  console.log(`"Grade: B (Good)"`);
} else if (score2 >= 70 && score2 < 80) {
  console.log(`"Grade: C (Average)"`);
} else if (score2 >= 60 && score2 < 70) {
  console.log(`"Grade: D (Pass)"`);
} else {
  console.log(`"Grade: F (Fail)"`);
}

let score3 = 75;

if (score3 >= 90) {
  console.log(`"Grade: A (Excellent)"`);
} else if (score3 >= 80 && score3 < 90) {
  console.log(`"Grade: B (Good)"`);
} else if (score3 >= 70 && score3 < 80) {
  console.log(`"Grade: C (Average)"`);
} else if (score3 >= 60 && score3 < 70) {
  console.log(`"Grade: D (Pass)"`);
} else {
  console.log(`"Grade: F (Fail)"`);
}

let score4 = 65;

if (score4 >= 65) {
  console.log(`"Grade: A (Excellent)"`);
} else if (score4 >= 80 && score4 < 90) {
  console.log(`"Grade: B (Good)"`);
} else if (score4 >= 70 && score4 < 80) {
  console.log(`"Grade: C (Average)"`);
} else if (score4 >= 60 && score4 < 70) {
  console.log(`"Grade: D (Pass)"`);
} else {
  console.log(`"Grade: F (Fail)"`);
}

let score5 = 59.99;

if (score5 >= 65) {
  console.log(`"Grade: A (Excellent)"`);
} else if (score5 >= 80 && score5 < 90) {
  console.log(`"Grade: B (Good)"`);
} else if (score5 >= 70 && score5 < 80) {
  console.log(`"Grade: C (Average)"`);
} else if (score5 >= 60 && score5 < 70) {
  console.log(`"Grade: D (Pass)"`);
} else {
  console.log(`"Grade: F (Fail)"`);
}

function checkTransactionNested(accountId, amount) {
  if (accountId !== null) {
    if (amount >= 0) {
      if (amount <= 10000) {
        return "Valid: " + accountId + " for $" + amount;
      } else {
        return "Error: Amount exceeds limit";
      }
    } else {
      return "Error: Negative amount";
    }
  } else {
    return "Error: No account ID";
  }
}

//Exercise 5: Early Return Pattern
let accountId = " ";
let amount = 300;
if (accountId == " ") {
  console.log("Error: No account ID");
} else if (amount < 0) {
  console.log("Error: Negative amount");
} else if (amount >= 10000) {
  console.log("Error: Amount exceeds limit");
}

let accountId1 = "123456 ";
let amount1 = -300;
if (accountId1 == " ") {
  console.log("Error: No account ID");
} else if (amount1 < 0) {
  console.log("Error: Negative amount");
} else if (amount1 >= 10000) {
  console.log("Error: Amount exceeds limit");
} else {
  console.log(`valid for ${accountId1} for amount ${amount1}`);
}

let accountId2 = "12345678 ";
let amount2 = 3000000;
if (accountId1 == " ") {
  console.log("Error: No account ID");
} else if (amount2 < 0) {
  console.log("Error: Negative amount");
} else if (amount2 >= 10000) {
  console.log("Error: Amount exceeds limit");
} else {
  console.log(`valid for ${accountId2} for amount ${amount2}`);
}

let accountId3 = "12345678 ";
let amount3 = 5000;
if (accountId3 == " ") {
  console.log("Error: No account ID");
} else if (amount3 < 0) {
  console.log("Error: Negative amount");
} else if (amount3 >= 10000) {
  console.log("Error: Amount exceeds limit");
} else {
  console.log(`valid for ${accountId3} for amount ${amount3}`);
}

// Exercise 6: Switch - Basic Value Matching

let transactionStatus = "DECLINED";

switch (transactionStatus) {
  case "APPROVED":
    console.log(`"Transaction approved"`);
    break;
  case "DECLINED":
    console.log("Transaction declined - contact your bank");
    break;
  case "PENDING":
    console.log("Transaction pending");
    break;
  case "ON_HOLD":
    console.log("Transaction on hold - review required");
    break;
  default:
    console.log("Unknown transaction status");
    break;
}

let transactionStatus5 = "APPROVED";

switch (transactionStatus5) {
  case "APPROVED":
    console.log(`"Transaction approved"`);
    break;
  case "DECLINED":
    console.log("Transaction declined - contact your bank");
    break;
  case "PENDING":
    console.log("Transaction pending");
    break;
  case "ON_HOLD":
    console.log("Transaction on hold - review required");
    break;
  default:
    console.log("Unknown transaction status");
    break;
}

let transactionStatus6 = "ON_HOLD";

switch (transactionStatus6) {
  case "APPROVED":
    console.log(`"Transaction approved"`);
    break;
  case "DECLINED":
    console.log("Transaction declined - contact your bank");
    break;
  case "PENDING":
    console.log("Transaction pending");
    break;
  case "ON_HOLD":
    console.log("Transaction on hold - review required");
    break;
  default:
    console.log("Unknown transaction status");
    break;
}

let transactionStatus7 = "PENDING";

switch (transactionStatus7) {
  case "APPROVED":
    console.log(`"Transaction approved"`);
    break;
  case "DECLINED":
    console.log("Transaction declined - contact your bank");
    break;
  case "PENDING":
    console.log("Transaction pending");
    break;
  case "ON_HOLD":
    console.log("Transaction on hold - review required");
    break;
  default:
    console.log("Unknown transaction status");
    break;
}

let transactionStatus8 = "FAILED";

switch (transactionStatus8) {
  case "APPROVED":
    console.log(`"Transaction approved"`);
    break;
  case "DECLINED":
    console.log("Transaction declined - contact your bank");
    break;
  case "PENDING":
    console.log("Transaction pending");
    break;
  case "ON_HOLD":
    console.log("Transaction on hold - review required");
    break;
  default:
    console.log("Unknown transaction status");
    break;
}

// Exercise 7: Switch - Grouping Cases (Multiple Cases, One Outcome)

let responseCode = 51;

switch (responseCode) {
  case 0:
    console.log(`"Transaction approved"`);
    break;
  case 8:
    console.log("Approved - ID verification required"); // "Approved - ID verification required"
    break;
  case 5:
  case 51:
  case 61:
    console.log("Declined - insufficient funds or over limit");
    // Group these: "Declined - insufficient funds or over limit"
    // (5, 51, and 61 all print the same message - intentional fall-through)
    break;
  case 54:
    console.log("Declined - expired card"); // "Declined - expired card"
    break;
  case 91:
  case 96:
  case 99:
    console.log("System error - try again later"); // Group these: "System error - try again later"
    break;
  default:
    // "Unknown response code: " + responseCode
    console.log("Unknown response code: " + responseCode);
}

let responseCode1 = 0;

switch (responseCode1) {
  case 0:
    console.log(`"Transaction approved"`);
    break;
  case 8:
    console.log("Approved - ID verification required"); // "Approved - ID verification required"
    break;
  case 5:
  case 51:
  case 61:
    console.log("Declined - insufficient funds or over limit");
    // Group these: "Declined - insufficient funds or over limit"
    // (5, 51, and 61 all print the same message - intentional fall-through)
    break;
  case 54:
    console.log("Declined - expired card"); // "Declined - expired card"
    break;
  case 91:
  case 96:
  case 99:
    console.log("System error - try again later"); // Group these: "System error - try again later"
    break;
  default:
    // "Unknown response code: " + responseCode
    console.log("Unknown response code: " + responseCode1);
}

let responseCode2 = 77;

switch (responseCode2) {
  case 0:
    console.log(`"Transaction approved"`);
    break;
  case 8:
    console.log("Approved - ID verification required"); // "Approved - ID verification required"
    break;
  case 5:
  case 51:
  case 61:
    console.log("Declined - insufficient funds or over limit");
    // Group these: "Declined - insufficient funds or over limit"
    // (5, 51, and 61 all print the same message - intentional fall-through)
    break;
  case 54:
    console.log("Declined - expired card"); // "Declined - expired card"
    break;
  case 91:
  case 96:
  case 99:
    console.log("System error - try again later"); // Group these: "System error - try again later"
    break;
  default:
    // "Unknown response code: " + responseCode
    console.log("Unknown response code: " + responseCode2);
}

// Exercise 8: Switch with Expressions

let score = 85;

// Math.floor(85 / 10) = 8 -> maps to grade B
switch (Math.floor(score / 10)) {
  case 10:
  case 9:
    console.log("Grade: A (Excellent)");
    break;
  case 8:
    console.log("Grade: B (Good)");
    break;
  case 7:
    console.log("Grade: C (Average)");
    break;
  case 6:
    console.log("Grade: D (Pass)");
    break;
  default:
    console.log("Grade: F (Fail)");
}

let score7 = 95;

// Math.floor(85 / 10) = 8 -> maps to grade B
switch (Math.floor(score7 / 10)) {
  case 10:
  case 9:
    console.log("Grade: A (Excellent)");
    break;
  case 8:
    console.log("Grade: B (Good)");
    break;
  case 7:
    console.log("Grade: C (Average)");
    break;
  case 6:
    console.log("Grade: D (Pass)");
    break;
  default:
    console.log("Grade: F (Fail)");
}

let score8 = 67;

// Math.floor(85 / 10) = 8 -> maps to grade B
switch (Math.floor(score8 / 10)) {
  case 10:
  case 9:
    console.log("Grade: A (Excellent)");
    break;
  case 8:
    console.log("Grade: B (Good)");
    break;
  case 7:
    console.log("Grade: C (Average)");
    break;
  case 6:
    console.log("Grade: D (Pass)");
    break;
  default:
    console.log("Grade: F (Fail)");
}

let score9 = 54;

// Math.floor(85 / 10) = 8 -> maps to grade B
switch (Math.floor(score9 / 10)) {
  case 10:
  case 9:
    console.log("Grade: A (Excellent)");
    break;
  case 8:
    console.log("Grade: B (Good)");
    break;
  case 7:
    console.log("Grade: C (Average)");
    break;
  case 6:
    console.log("Grade: D (Pass)");
    break;
  default:
    console.log("Grade: F (Fail)");
}

// 8b: Switch on `true` - range matching with expressions
//When you need range checks but want switch style, switch on the literal `true` and put the condition in each `case`:

let processingTime = 3.5; // transaction processing time in seconds

switch (true) {
  case processingTime < 1:
    console.log("Instant processing");
    break;

  case processingTime < 3:
    console.log("Fast processing");
    break;

  case processingTime < 6:
    console.log("Acceptable - flag if this becomes a trend");
    break;

  default:
    console.log("Slow - investigate the delay");
}

let processingTime1 = 0.5; // transaction processing time in seconds

switch (true) {
  case processingTime1 < 1:
    console.log("Instant processing");
    break;

  case processingTime1 < 3:
    console.log("Fast processing");
    break;

  case processingTime1 < 6:
    console.log("Acceptable - flag if this becomes a trend");
    break;

  default:
    console.log("Slow - investigate the delay");
}

let processingTime2 = 8; // transaction processing time in seconds

switch (true) {
  case processingTime2 < 1:
    console.log("Instant processing");
    break;

  case processingTime2 < 3:
    console.log("Fast processing");
    break;

  case processingTime2 < 6:
    console.log("Acceptable - flag if this becomes a trend");
    break;

  default:
    console.log("Slow - investigate the delay");
}

let alertPriority = "high";

switch (alertPriority) {
  case "High":
    console.log("Urgent");
    break;
  case "high":
    console.log("Also urgent"); // here output is "Also urgent" as its case sensitivity
    break;
}

let x = 2;

switch (x) {
  case 1:
    console.log("one");
  case 2:
    console.log("two");
  case 3:
    console.log("three");
  default:
    console.log("other");
}
