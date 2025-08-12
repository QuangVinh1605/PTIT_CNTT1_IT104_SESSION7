"use strict";
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(input) {
        this.speed -= input;
        if (this.speed < 0) {
            this.speed = 0;
        }
    }
    speedUp(input) {
        this.speed += input;
    }
    showSpeed() {
        console.log(`toc do hien tai la:${this.speed}`);
    }
}
class Bycicle extends Vehicle {
    constructor(name, speed, id, gear) {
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
