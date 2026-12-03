let age = 25;

if (age >= 18 && age < 65) {
  console.log("Eligible for the screening (18-65)");
} else {
  console.log("Outside the screening's eligible age range");
}

let age1 = 18;

if (age1 >= 18 && age1 < 65) {
  console.log("Eligible for the screening (18-65)");
} else {
  console.log("Outside the screening's eligible age range");
}

let age2 = 17;

if (age2 >= 18 && age2 < 65) {
  console.log("Eligible for the screening (18-65)");
} else {
  console.log("Not eligible (too young)");
}

let age3 = 65;
if (age3 >= 18 && age3 <= 65) {
  console.log("Eligible for the screening (18-65)");
} else {
  console.log("Eligible (boundary))");
}

let age4 = 66;
if (age4 >= 18 && age4 < 65) {
  console.log("Eligible for the screening (18-65)");
} else {
  console.log("Not eligible (too old)");
}

//## Exercise 2: Patient Intake Validator

let patientId = `"P-1001"`;
let insuranceId = `"INS-778"`;
let referralCode = `""`;

if ((patientId !== "" && insuranceId !== "") || referralCode !== "") {
  console.log("Sufficient intake information");
} else {
  console.log(
    "Insufficient intake information - provide patient ID+insurance ID OR a referral code",
  );
}

let patientId2 = "P-1002";
let insuranceId2 = "";
let referralCode2 = "";

if ((patientId2 !== "" && insuranceId2 !== "") || referralCode2 !== "") {
  console.log("Sufficient intake information");
} else {
  console.log(
    "Insufficient intake information - provide patient ID+insurance ID OR a referral code",
  );
}

let patientId3 = "";
let insuranceId3 = "";
let referralCode3 = "REF22";

if ((patientId3 !== "" && insuranceId3 !== "") || referralCode3 !== "") {
  console.log("Sufficient intake information");
} else {
  console.log(
    "Insufficient intake information - provide patient ID+insurance ID OR a referral code",
  );
}

let patientId4 = "ABC24";
let insuranceId4 = "";
let referralCode4 = "REF22";

if ((patientId4 !== "" && insuranceId4 !== "") || referralCode4 !== "") {
  console.log("Sufficient intake information");
} else {
  console.log(
    "Insufficient intake information - provide patient ID+insurance ID OR a referral code",
  );
}

//## Exercise 3: Appointment Status Validator
let status1 = "COMPLETED";
let complications = 0;

if (
  (status1 === "COMPLETED" || status1 === "RESCHEDULED") &&
  complications === 0
) {
  console.log("Appointment closed out cleanly");
} else {
  console.log("Appointment needs follow-up");
}

let status2 = "COMPLETED345";
let complications2 = 0;

if (
  (status2 === "COMPLETED" || status2 === "RESCHEDULED") &&
  complications2 === 0
) {
  console.log("Appointment closed out cleanly");
} else {
  console.log("Appointment needs follow-up");
}

let status3 = "RESCHEDULED";
let complications3 = 0;

if (
  (status3 === "COMPLETED" || status3 === "RESCHEDULED") &&
  complications3 === 0
) {
  console.log("Appointment closed out cleanly");
} else {
  console.log("Appointment needs follow-up");
}

let status4 = "COMPLETED";
let complications4 = 2;

if (
  (status4 === "COMPLETED" || status4 === "RESCHEDULED") &&
  complications4 === 0
) {
  console.log("Appointment closed out cleanly");
} else {
  console.log("Appointment needs follow-up");
}

//## Exercise 4: Wait Time Validator

let waitTime = 25;

if (waitTime < 30) {
  console.log("Wait time within target (X minutes)");
} else {
  console.log("Wait time exceeds target (X minutes, target: 30 minutes)");
}

let waitTime2 = 35;

if (waitTime2 < 30) {
  console.log("Wait time within target (X minutes)");
} else {
  console.log("Wait time exceeds target (X minutes, target: 30 minutes)");
}

let waitTime3 = 30;

if (waitTime3 < 30) {
  console.log("Wait time within target (X minutes)");
} else {
  console.log("Wait time exceeds target (X minutes, target: 30 minutes)");
}

let waitTime4 = 29.9;

if (waitTime4 < 30) {
  console.log("Wait time within target (X minutes)");
} else {
  console.log("Wait time exceeds target (X minutes, target: 30 minutes)");
}

/*## Additional Challenges
### Challenge: Complete Patient Intake Validator*/
//**Scenario:** Complete patient intake validator with multiple validation rules*

function validatePatientIntake(patientName, contactNumber, email, age) {
  console.log("Validating patient intake...\n");

  // 1. Validate Patient Name
  if (!patientName === "") {
    return "Error: Patient name cannot be empty.";
  } else if (patientName.length < 3 || patientName.length > 40) {
    return "Error: Patient name must be between 3 and 40 characters.";
  }

  // 2. Validate Contact Number
  else if (!contactNumber === "") {
    return "Error: Contact number cannot be empty.";
  } else if (contactNumber.length < 10) {
    // .replace(/\D/g, '') removes any non-digit characters (like spaces or dashes) to count actual digits
    return "Error: Contact number must contain at least 10 digits.";
  }

  // 3. Validate Email
  else if (!email === "") {
    return "Error: Email cannot be empty.";
  } else if (!email.includes("@") || !email.includes(".")) {
    return "Error: Email must contain both '@' and '.'.";
  }

  // 4. Validate Age
  else if (age === undefined || age === null || isNaN(age)) {
    return "Error: Age must be a valid number.";
  } else if (age < 0 || age > 120) {
    return "Error: Age must be between 0 and 120.";
  }

  // If all checks pass
  else {
    return "Success: All patient intake validations passed.";
  }
}

let result = validatePatientIntake(
  "Aisha Khan",
  "9876543210",
  "aisha@example.com",
  32,
);
console.log(result);

let result1 = validatePatientIntake(
  "Aisha Khan",
  "9876543210",
  "aishaexample.com",
  155,
);
console.log(result1);
