let policyTypes = ["Auto", "Home", "Life", "Health"];
console.log(policyTypes);
console.log(policyTypes.length);
console.log(policyTypes[0]);
console.log(policyTypes[3]);

let claimStatuses = ["Filed", "Under Review", "Approved", "Rejected"];
console.log(`First (index 0): ${claimStatuses[0]}`);
console.log(`Second (index 1): ${claimStatuses[1]}`);
console.log(`Third(index2): ${claimStatuses[2]}`);
console.log(`Fourth(index3) ${claimStatuses[3]} `);

claimStatuses.forEach((value, index) => {
  const position = String(index + 1).padEnd(10);
  const idx = String(index).padEnd(8);

  console.log(`Position  ${position} ID ${idx} Value ${value}`);
});

let premiumAmounts = [450, 620, 380, 900];
console.log(premiumAmounts);
console.log(`firstAmount: ${premiumAmounts[0]}`);

const LastAmount = premiumAmounts[premiumAmounts.length - 1]; //Last amount (using `.length - 1`, not a hard-coded index
console.log(`LastAmount:${LastAmount}`);

const secondAmount = premiumAmounts[premiumAmounts.length - 2];
console.log(`second to last amount is: ${secondAmount} `); //Second-to-last amount (using `.length - 2`)

/*Amounts: [ 450, 620, 380, 900 ]
Total amounts: 4

First amount: 450
Last amount: 900
Second-to-last amount: 380*/
