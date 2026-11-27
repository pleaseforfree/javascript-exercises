// Name: ________Ruzibiza Mugisha Junior__________
// Class: _______L3 SOD A___________
 // Part D: Mixed challenges

// D1
function countVowels(text) {
    let count = 0;
    for (const letter of text.toLowerCase()) {
        if ("aeiou".includes(letter)) {
            count++;
        }
    }
    return count;
}
console.log(countVowels("Software Development"));
console.log(countVowels("JavaScript"));

// D2
function isPalindrome(word) {
    word = word.toLowerCase();
    let reversed = "";
    for (let i = word.length - 1; i >= 0; i--) {
        reversed += word[i];
    }
    return word === reversed;
}
console.log(isPalindrome("level"));
console.log(isPalindrome("Kayak"));
console.log(isPalindrome("hello"));

// D3
function reverseWords(text) {
    let words = text.split(" ");
    let reversedWords = [];
    for (let i = words.length - 1; i >= 0; i--) {
        reversedWords.push(words[i]);
    }
    return reversedWords.join(" ");
}
console.log(reverseWords("I love coding"));

// D4
function formatName(text) {
    text = text.trim();
    let names = text.split(" ");
    names[0] = names[0].toUpperCase();
    for (let i = 1; i < names.length; i++) {
        names[i] = names[i][0].toUpperCase() + names[i].slice(1).toLowerCase();
    }
    return names.join(" ");
}

const names = ["uwase aline", "ishimwe bruno", "keza divine", "mugisha eric", "iradukunda grace"];
const marks = [85, 64, 91, 48, 72];
let totalMarks = 0;
let competentCount = 0;

for (let i = 0; i < names.length; i++) {
    let status = marks[i] >= 70 ? "Competent" : "Not yet competent";
    console.log(`${i + 1}. ${formatName(names[i])} - ${marks[i]} - ${status}`);
    totalMarks += marks[i];
    if (marks[i] >= 70) competentCount++;
}
console.log("Average:", (totalMarks / marks.length).toFixed(1));
console.log("Competent:", competentCount);

// D5
for (let i = 1; i <= 15; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("Muraho Kigali");
    } else if (i % 3 === 0) {
        console.log("Muraho");
    } else if (i % 5 === 0) {
        console.log("Kigali");
    } else {
        console.log(i);
    }
}

// D6
function strength(password) {
    let hasDigit = false;
    let hasCapital = false;

    for (const character of password) {
        if (character >= "0" && character <= "9") {
            hasDigit = true;
        }
        if (character >= "A" && character <= "Z") {
            hasCapital = true;
        }
    }

    if (password.length >= 8 && hasDigit && hasCapital) {
        return "Strong";
    } else {
        return "Weak";
    }
}
console.log(strength("Kigali2026"));
console.log(strength("kigali2026"));
console.log(strength("Kig2"));
console.log(strength("KIGALIRWANDA"));
