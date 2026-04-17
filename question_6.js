/*Create an object called myProfile with at least 4 properties: name, age, country, and hobby. Then write a function
displayProfile(person) that logs a sentence describing the person using their properties.*/

let myProfile = {
    name : "Wonuola",
    age : 24,
    country : "Nigeria",
    hobby : "Coding",
}

//Using the function displayProfile(person)
function displayProfile(person) {
    console.log(
    `${person.name} is ${person.age} years old from ${person.country} and enjoys ${person.hobby}.`
    );
}
displayProfile(myProfile);