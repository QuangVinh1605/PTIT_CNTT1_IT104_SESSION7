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
//     public status: string;
//     constructor(id: number, userName: string, password: string, role: string, status: string) {
//         super(id, userName, password, role);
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

// const user1 = new UserAcc(1, "NguyenQuangVinh", "123456", "user", "active");
// user1.login("123456");
// user1.logout();

// const user2 = new UserAcc(2, "BuiThiDiemQuynh", "654321", "user", "banned");
// user2.login("654321");