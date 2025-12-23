console.log("-----------Task 1-----------");

for (let i = 1; i <= 10; i++) {
    console.log("i equals:" + i);
}

var a = 1;
while (a <= 10) {
    console.log("a equals:" + a);
    a++;
}

console.log("-----------Task 2-----------");

var c;
let arr = [4, "Hey!", true, false, null, c, Symbol("foo"), 256n, 50, "the last one"];

console.log("using the forEach method:"); 

arr.forEach((element, index) => console.log(typeof element));

console.log("using the for loop:");

for (let i = 0; i < arr.length; i++) {
    console.log(typeof arr[i]);
}

console.log("using the while loop:");

let index = 0;
while (index < arr.length) {
    console.log(typeof arr[index]);
    index++;
}

console.log("using the do while loop:");

index = 0;
do {
    console.log(typeof arr[index]);
    index++;
} while (index < arr.length);

console.log("-----------Task 3-----------");

let data = [
    {name: "Vlad", age: 20, pets: ["cat"]},
    {name: "Anna", age: 18, pets: ["hamster", "cat"]},
    {name: "Mike", age: 25, pets: ["snake"]},
    {name: "Sara", age: 30, pets: ["dog", "cat", "fish"]},
    {name: "John", age: 40, pets: ["parrot"]},    
]

console.log(data.filter(person => person.age > 20)); 

data.map(person => person.pets.push("turtle"));

console.log(data); 

console.log("-----------Task 4-----------");

let emptyArr = new Array(10);

emptyArr.fill(42, 0, 10);
console.log(emptyArr);

emptyArr.splice(4, 1, "answer");
console.log(emptyArr.find(element => element === "answer"));

console.log("-----------Task 5-----------");

var criminalRecord = {
    name: "Jack",
    age: 35,
    crimes: ["theft", "burglary"],
    isConvicted: true,
    punishment: "1.5 years in prison"
};

if (Object.keys(criminalRecord).includes("punishment")) {
    console.log("The punishment is already defined: " + criminalRecord.punishment);
} else {
    criminalRecord.punishment = "1 year of community service";
    console.log(criminalRecord);
}

if (Object.hasOwn(criminalRecord, "freeOnBail") == true) {
    console.log("The court will discuss this case more deeply");
} else {
    console.log("The court will not discuss this case more deeply");
}

if (Object.values(criminalRecord).includes("Jack")) {
    console.log("It is was my roomate jack, I can't believe it!");
} else {
    console.log("I don't know this dude");
}

