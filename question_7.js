/*Write a function formatName(firstName, lastName) that trims extra spaces from both inputs and returns the full
name in this exact format: 'LASTNAME, Firstname'.
Test: formatName(' esther ', ' ogbu ') should return 'OGBU, Esther'*/

let firstName = ' esther ';
let lastName =  ' ogbu ';

function formatName(firstName, lastName){
    let first = firstName.trim();
    let last = lastName.trim();

    return last.toUpperCase() + ", " +
        first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}
console.log(formatName(firstName, lastName));



