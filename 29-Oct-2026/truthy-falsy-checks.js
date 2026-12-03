let complaintReason = "";
if (complaintReason) {
  console.log("Complaint on file");
} else {
  console.log("No Complaint");
}
let appointmentType;

let displayAppointmentType = appointmentType || "General Consultation";

console.log(displayAppointmentType);

let symptoms = [];

if (symptoms) {
  console.log("Wrong check on empty array: Has symptoms!");
}

let symptoms1 = ["Ankush", "Mohit"];
if (symptoms1.length > 0) {
  console.log("Correct check: No symptoms");
} else {
  console.log("Wrong check on empty array: Has symptoms!");
}

let complications = 0;
if (complications) {
  console.log(
    "Wrong check on zero: No complications (misleading - 0 is falsy)",
  );
}

/*let complications = 0
if (complications>0) {
console.log("Correct check: 0 complications recorded");
}*/

let followUpDays = 0;
let followupSameDays = followUpDays || 7;
console.log("Follow up on the same days", followupSameDays);

followupSameDays = followUpDays ?? 7;
console.log("Follow up on the same days", followupSameDays);

/*let followUpWeeks = null;
followupWeeksConfirm = followUpWeeks ?? 4;
console.log("Follow up after weeeks ?? ", followupWeeksConfirm);
*/

let followUpWeeks;
followupWeeksConfirm = followUpWeeks ?? 4;
console.log("Follow up after weeeks ?? ", followupWeeksConfirm);
