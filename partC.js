// Name: ____Ruzibiza Mugisha Junior______________
// Class: __L3 SOD A________________
 // Part C: Loops

// C1
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

// C2
let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total);

// C3
for (let i = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}

// C4
let savings = 0;
let weeks = 0;
while (savings < 10000) {
    savings += 1500;
    weeks++;
}
console.log(weeks, savings);

// C5
let count = 5;
do {
    console.log(count);
    count--;
} while (count > 0);
console.log("Go!");

let a = 0;
do {
    console.log("do");
} while (a > 0);

let b = 0;
while (b > 0) {
    console.log("while");
}

// C6
const marks = [85, 64, 91, 48, 72];
let competent = 0;
let highest = marks[0];
let sumMarks = 0;
for (const mark of marks) {
    if (mark >= 70) competent++;
    if (mark > highest) highest = mark;
    sumMarks += mark;
}
console.log("Competent:", competent);
console.log("Highest:", highest);
console.log("Average:", sumMarks / marks.length);

// C7
const trainee = { name: "Keza", level: "L3", trade: "SOD" };
for (const key in trainee) {
    console.log(key + ": " + trainee[key]);
}

// C8
for (let i = 1; i <= 20; i++) {
    if (i === 17) break;
    if (i % 3 === 0) continue;
    console.log(i);
}

// C9
for (let row = 1; row <= 5; row++) {
    let stars = "";
    for (let col = 1; col <= row; col++) {
        stars += "*";
    }
    console.log(stars);
}

// C10
let i = 3;
while (i > 0) {
    console.log(i);
    i--;
}

// C11
let s = "";
for (let i = 0; i < 3; i++) s += i;
console.log(s);

for (let i = 1; i <= 10; i += 3) console.log(i);
