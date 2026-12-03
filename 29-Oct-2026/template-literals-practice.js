let firstName = "Ajay";
let lastName = "Mishra";
console.log(`FullName is ${firstName} ${lastName}`);
console.log(
  `Email id is ${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
);

let patientName = "Aisha Khan";
let email = "aisha.khan@example.com";
let appointmentType = "Annual Checkup";

console.log(
  `Patients Hospital visit confirmation details: Patient: ${patientName} email id: ${email} appointment type: ${appointmentType} 
  Total Fee${500 + 250}`,
);

const baseUrl = "https://portal.sunrisehealth.example.com";
const patientId = "P-1001";
const visitDate = "2026-08-06";

console.log(
  `The appointments page URL: ${baseUrl} /patients ${patientId} /appointments`,
);

console.log(`[Selector data-patient-id=${patientId}]`);
console.log(`Appointment booked for ${patientName} on ${visitDate}`);
