"use strict";
class User {
    name;
    id;
    email;
    password;
    phone;
    age;
    constructor(name, id, email, password, phone, age) {
        this.name = name;
        this.id = id;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
        if (age >= 18 && age <= 60) {
            this.age = age;
        }
        else {
            throw new Error("Age must be between 18 and 60");
        }
    }
    displayinfo() {
        console.log("User Info");
        console.log("Name: " + this.name);
        console.log("ID: " + this.id);
        console.log("Email: " + this.email);
        console.log("Phone: " + this.phone);
        console.log("Age: " + this.age);
    }
}
