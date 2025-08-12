"use strict";
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfor() {
        console.log(`ten nhan vien: ${this.name}`);
        console.log(`cong ty:${this.company}`);
        console.log(`sdt:${this.phone}`);
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printManagerInfor() {
        console.log(`ten: ${this.name}`);
        console.log(`company:${this.company}`);
        console.log(`teamSize:${this.teamSize}`);
    }
}
const employee = new Employee("vinh", "rikkei", "0384001030");
employee.printInfor();
const manager = new Manager("Tuan", "rikkei", "03111111111", 10);
manager.printManagerInfor();
manager.printInfor();
