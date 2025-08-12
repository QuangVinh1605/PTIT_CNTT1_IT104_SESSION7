class Employee{
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    public printInfor(): void{
        console.log(`ten nhan vien: ${this.name}`);
        console.log(`cong ty:${this.company}`);
        console.log(`sdt:${this.phone}`);
        
        
        
    }
}
class Manager extends Employee {
    public teamSize:number;
    constructor(name: string, company: string, phone:string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    public printManagerInfor(): void{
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