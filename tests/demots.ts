let testMessage : string = "Hello World";
testMessage = "bye";
console.log(testMessage);

let age : number = 25;
age = 30;
console.log(age);

let isLoggedIn : boolean = true;
isLoggedIn = false;

let numbers : number[] = [1,2,3,4];

let data : any = "Hello";
data = 123;

function add(a: number, b: number): number {
    return a + b;
}

add(5,10);

let user : {name: string, age: number, location?: string} = {
    name: "John",
    age: 30
};
console.log(user);
user.location = "USA";
console.log(user);