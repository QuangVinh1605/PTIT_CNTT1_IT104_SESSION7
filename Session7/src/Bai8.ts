class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: boolean;

    constructor(accountNumber: string, balance: number = 0) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = true;
    }

    deposit(input: number) {
        if (input > 0) {
            this.balance += input;
            this.history.push(`nap: +${input} | so du: ${this.balance}`);
        } else {
            console.log("so tien nap vao phai lon hon 0");
        }
    }

    withdraw(input: number) {
        if (input > 0 && input <= this.balance) {
            this.balance -= input;
            this.history.push(`Rút: -${input} | Số dư: ${this.balance}`);
        } else {
            console.log("so tien rut khong hop le");
        }
    }

    showHistory() {
        console.log(`lich su giao dich: ${this.accountNumber}:`);
        this.history.forEach(item => console.log(item));
    }
}

class CheckingAccount extends Account {
    private overdraftLimit: number;

    constructor(accountNumber: string, balance: number = 0, overdraftLimit: number = 0) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }

    withdraw(input: number) {
        if (input <= 0) {
            console.log("so tien rut phai lon hon 0");
            return;
        }

        if (this.balance - input >= -this.overdraftLimit) {
            this.balance -= input;
            this.history.push(`rut: -${input} | so du: ${this.balance}`);
        } else {
            console.log(`khong the rut qua han muc ${this.overdraftLimit}`);
        }
    }
}

const checkingAcc = new CheckingAccount("ABC001", 1000, 500);

checkingAcc.deposit(500);  
checkingAcc.withdraw(1200); 
checkingAcc.withdraw(400);
checkingAcc.showHistory();
