// class Account {
//     public id: number;
//     public userName: string;
//     private password: string;
//     public isLogin: boolean;
//     public role: string;

//     constructor(id: number, userName: string, password: string, role: string) {
//         this.id = id;
//         this.userName = userName;
//         this.password = password;
//         this.isLogin = false;
//         this.role = role;
//     }

//     login(password: string): void {
//         if (this.password === password) {
//             this.isLogin = true;
//             console.log(`dang nhap thanh cong`);
//         } else {
//             console.log(`sai mat khau`);
//         }
//     }

//     logout(): void {
//         if (this.isLogin) {
//             this.isLogin = false;
//             console.log(`dang xuat thanh cong`);
//         } else {
//             console.log(`ban chua dang nhap`);
//         }
//     }
// }

// class UserAcc extends Account {
//     public status: "active" | "banned";
//     constructor(id: number, userName: string, password: string, status: "active" | "banned" = "active") {
//         super(id, userName, password, "user");
//         this.status = status;
//     }
//     login(password: string): void{
//         if (this.status === "active") {
//             super.login(password);
//         } else if(this.status==="banned") {
//             console.log(`tai khoan bi khoa`);
//         }
//     }
// }

// class adminAcc extends Account{
//     constructor(id: number, userName: string, password: string) {
//         super(id, userName, password, "admin");

//     }
//     banUser(user: UserAcc): void{
//         user.status = "banned";
//         console.log(`nguoi dung ${user.userName} da bi cam`);
        
//     }
// }
// const user1 = new UserAcc(1, "Cat", "123");
// const user2 = new UserAcc(2, "vinh", "456");
// const admin = new adminAcc(99, "admin", "admin123");

// user1.login("123");
// admin.banUser(user1);
