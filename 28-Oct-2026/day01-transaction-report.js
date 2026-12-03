const title = "Daily Transaction Report";
let transactionOneId = "TXN-101";
let transactionOneAmount = "1000";
let transactionOneStatus = "APPROVED";
let transactionTwoId = "TXN-102";
let transactionTwoAmount = "2000";
let transactionTwoStatus = "DECLINED";
let transactionThreeId = "TXN-103";
let transactionThreeAmount = "3000";
let transactionThreeStatus = "PENDING";
let transactionFourId = "TXN-104";
let transactionFourAmount = "4000";
let transactionFourStatus = "APPROVED";
let transactionFiveId = "TXN-105";
let transactionFiveAmount = "5000";
let transactionFiveStatus = "APPROVED";
let total_Transactions = 5;
let approved = 3;
let declined = 1;
let pending = 1;

console.log(`============${title}  =================`);
console.log(`Transaction 1 ${transactionOneId} Amount  ${transactionOneAmount}
Status ${transactionOneStatus}`);
console.log(" ");
console.log(`Transaction 2 ${transactionTwoId} Amount  ${transactionTwoAmount}
Status ${transactionTwoStatus}`);
console.log(" ");
console.log(`Transaction 3 ${transactionThreeId} Amount ${transactionThreeAmount}
Status ${transactionThreeStatus}`);
console.log(" ");
console.log(`Transaction 4 ${transactionFourId} Amount ${transactionFourAmount}
Status ${transactionFourStatus}`);
console.log(" ");
console.log(`Transaction 5 ${{ transactionFiveId }} Amount ${transactionFiveAmount}
Status ${transactionFiveStatus}`);

console.log(`============Summary =================`);
console.log(`Total Transaction are ${total_Transactions}`);
console.log(`Total Approved Transactions are ${approved}`);
console.log(`Total Declined transaction are ${declined}`);
console.log(`Total Pending Transaction are ${pending}`);
console.log(`============END==========`);
