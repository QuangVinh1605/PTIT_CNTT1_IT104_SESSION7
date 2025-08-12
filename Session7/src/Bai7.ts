// class Account{
//     public accountNumber: number;
//     protected balance: number;
//     protected history: string[];
//     protected status: string;

//     constructor(accountNumber: number, balance: number) {
//         this.accountNumber = accountNumber;
//         this.balance = balance;
//         this.history = [];
//         this.status = "active";
//     }

//     deposit(input: number): void{
//         if (input <= 0) {
//             console.log(`so tien nap vao phai lon hon 0`);
//             return;
//         }
//         this.balance += input;
//         this.history.push(`nap ${input} vao tai khoan. So du: ${this.balance}`)
//     }

//     withdraw(input: number): void{
//         if (input <= 0) {
//             console.log(`so tien rut ra phai lon hon 0`);
//             return;
            
//         }
//         if (input > this.balance) {
//             console.log(`so du tai khoan khong du`);
//             return;
            
//         }
//         this.balance -= input;
//         this.history.push(`rut ${input} tu tai khoan. so du: ${this.balance} `)
//     }

//     showHistory(): void{
//         console.log(`lich su giao dich cua tai khoan ${this.accountNumber}:`);
//         this.history.forEach((h, index) => {
//             console.log(`${index+1}.${h}`);
            
//         })
        
//     }
// }
// class SavingAccount extends Account{
//     public interestRate: number;

//     constructor(accountNumber: number, balance: number, interestRate: number) {
//         super(accountNumber, balance);
//         this.interestRate = interestRate;
//     }
//     withdraw(input: number): void{
//         if (input <= 0) {
//             console.log(`so tien rut phai lon hon 0`);
//             return;
            
//         }
//         if (input > this.balance) {
//             console.log(`so du khong du de rut, sut toi da ${this.balance}`);
//             input = this.balance;
            
//         }
//         this.balance -= input;
//         this.history.push(`rut ${input} ra khoi tai khoan. so du tai khoan ${this.balance}`);

            
//     }
// }

// const acc1 = new SavingAccount(123456789, 0, 5);
// acc1.deposit(1000);
// acc1.withdraw(300);
// acc1.withdraw(800);
// acc1.deposit(500);
// acc1.withdraw(500);
// acc1.showHistory();