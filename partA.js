// Name: Ruzibiza Mugisha Junior__________________
// Class: L3 SOD A__________________
 // Part A: String methods

// A1
let school = "SOS HG";
let trade = 'Software Development';
let msg = "He said \"Muraho!\"\nWelcome to SOS HG";
console.log(msg);

// A2
let name = "aline";
console.log(name.length, name.toUpperCase(), name[0], name.at(-1));

// A3
const first = "Eric";
const marks = 82;
console.log(first + " got " + marks + " marks");
console.log(`${first} got ${marks} marks`);

// A4
function formatName(text) {
    text = text.trim();
    let names = text.split(" ");
    names[0] = names[0].toUpperCase();

    for (let i = 1; i < names.length; i++) {
        names[i] = names[i][0].toUpperCase() + names[i].slice(1).toLowerCase();
    }

    return names.join(" ");
}
console.log(formatName(" uwase aline "));
console.log(formatName("ishimwe BRUNO"));

// A5
const email = "keza.divine@sos.rw";
console.log(email.includes("@"));
console.log(email.indexOf("@"));
console.log(email.startsWith("keza"));
console.log(email.endsWith(".rw"));
let atPosition = email.indexOf("@");
console.log(email.slice(0, atPosition));

// A6
const sentence = "JS is fun. JS is fast.";
console.log(sentence.replace("JS", "JavaScript"));
console.log(sentence.replaceAll("JS", "JavaScript"));
// replace() changes the first match; replaceAll() changes every match.

// A7
const phone = "0788123456";
console.log(phone.slice(0, 4) + " " + phone.slice(4, 7) + " " + phone.slice(7));
console.log(phone.slice(0, 3) + "****" + phone.slice(7));

// A8
console.log("5" + 3, "5" - 3, "abc".charAt(1), " hi ".length,
    "Hello".slice(1, 3), "Hello".substring(3, 1));
