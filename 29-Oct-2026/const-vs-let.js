const clinic_phone_number = "022-4000-1234"; //phone number is constant
const max_patients_per_day = 40; //Max patient count wont change for any day.
//max_patients_per_day = 45;//TypeError: Assignment to constant variable.
let patients_waiting = 4; //patient in waiting can change through out the day
patients_waiting = 5;
//let patients_waiting;//Identifier 'patients_waiting' has already been declared
let current_token_number = 12;
current_token_number = 13;
//const clinicCode;//Missing initializer in const declaration

console.log(clinic_phone_number);
console.log(max_patients_per_day);
console.log(patients_waiting);
console.log(current_token_number);
