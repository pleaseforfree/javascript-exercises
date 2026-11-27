// Name: _Ruzibiza Mugisha Junior_________________
// Class:L3 SOD A __________________
 // Part B: Conditional statements

// B1
function decision(marks) {
    if (marks >= 70) {
        return "Competent";
    } else {
        return "Not yet competent";
    }
}
console.log(decision(70));
console.log(decision(69));

// B2
function grade(marks) {
    if (marks < 0 || marks > 100) {
        return "Invalid";
    } else if (marks >= 80) {
        return "A";
    } else if (marks >= 70) {
        return "B";
    } else if (marks >= 60) {
        return "C";
    } else if (marks >= 50) {
        return "D";
    } else {
        return "E";
    }
}
console.log(grade(95), grade(80), grade(79), grade(65),
    grade(50), grade(49), grade(101), grade(-5));

// B3
let age = 17;
let result = age >= 18 ? "Adult" : "Minor";
console.log(result);

// B4
function dayName(n) {
    switch (n) {
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6: return "Saturday";
        case 7: return "Sunday";
        default: return "Invalid day";
    }
}
console.log(dayName(3), dayName(7), dayName(9));

// B5
function scholarship(marks, attendance) {
    if ((marks >= 80 && attendance >= 90) || marks >= 90) {
        return "Yes";
    } else {
        return "No";
    }
}
console.log(scholarship(85, 95));
console.log(scholarship(85, 80));
console.log(scholarship(92, 60));
console.log(scholarship(70, 100));

// B6
function network(phone) {
    if (phone.length !== 10 || phone.slice(0, 2) !== "07") {
        return "Invalid number";
    }
    let prefix = phone.slice(0, 3);
    if (prefix === "078" || prefix === "079") {
        return "MTN";
    } else if (prefix === "072" || prefix === "073") {
        return "Airtel";
    } else {
        return "Invalid number";
    }
}
console.log(network("0788123456"));
console.log(network("0731234567"));
console.log(network("0751234567"));
console.log(network("078812345"));

// B7
function check(marks) {
    if (marks >= 70) {
        return "Competent";
    } else {
        return "Not yet competent";
    }
}
console.log(check(40));

// B8
const out = [];
if ("0") out.push("A");
if (0) out.push("B");
if ("") out.push("C");
if ([]) out.push("D");
console.log(out.join(" "), "5" == 5, "5" === 5);
