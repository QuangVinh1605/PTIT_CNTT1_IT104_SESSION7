class Vehicle{
    protected name: string;
    protected speed: number;
    protected id: string;

    constructor(name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    public slowDown(input:number): void{
        this.speed -= input;
        if (this.speed< 0) {
            this.speed = 0;
        }
    }
    public speedUp(input: number): void{
        this.speed += input;

    }
    public showSpeed(): void{
        console.log(`toc do hien tai la:${this.speed}`);
        
    }
}
class Bycicle extends Vehicle{
    private gear: number;

    constructor(name: string, speed: number, id: string, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfor() {
        console.log(`ten xe:${this.name}`);
        console.log(`id:${this.id}`);
        console.log(`speed:${this.speed}`);
        console.log(`gear:${this.gear}`);
        
        
    }

}
const myBike = new Bycicle("xe dap dang yeu", 50, "xd101", 500);
myBike.showInfor();
myBike.slowDown(10);
myBike.showSpeed();
myBike.speedUp(1000);
myBike.showSpeed();