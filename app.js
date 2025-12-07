// 1. Create an array of 3 student names and add one more using push().
let student = [`alex` , `jhon snow` , `harrdy potter`];
student.push(`inshal`)
console.log(student);


// 2. Remove the last item from an array of fruits using pop().
let fruits = [`apple` , `mango` , `graps` , `cherry`];
fruits.pop();
console.log(fruits);



// 3. Add "Monday" to the beginning of a days array using unshift().
let days = [`tuesday` , `wednesday` , `thursday`];
days.unshift(`monday`);
console.log(days);


// 4. Remove the first item from an array of colors using shift().
let colors = [`black` , `white` , `red` , `blue`];
colors.shift();
console.log(colors);



// 5. Use splice() to insert "Math" and "Science" at index 2 of a subjects array.
let subject = [`history` , `geography` , `physics`];
subject.splice (2, 0, `math` , `science`)
console.log(subject);




// 6. Use splice() to remove 2 elements starting from index 1 of a cities array.
let cities = [`berlin` , `paris` , `rome` , `islamabad` , `new york`]
cities.splice (2 , 2)
console.log(cities);


// 7. Use slice() to get the first 3 items from a countries array.
let countries = [`pakistan` , `india` , `china` , `japan` , `australia`];
let firstThree = countries.slice (0 , 3)
console.log(firstThree);   



// 8. Convert the string "apple,banana,mango" into an array using split().
let fruitString = "apple,banana,mango";
let fruitArray = fruitString.split (",")
console.log(fruitArray);


// 9. Join an array of characters ['J','S'] into a single string using join().
let chars = ['J','S'];
let joinedString = chars.join ("")


// 10. Combine two arrays ['pen','pencil'] and ['eraser','sharpener'] using
// concat().
let array1 = ['pen','pencil'];
let array2 = ['eraser','sharpener'];
let combinedArray = array1.concat (array2)
console.log(combinedArray);


// 11. Sort an array of numbers [10, 5, 2, 8] using sort() (as strings).
let numbers = [10, 5, 2, 8];
numbers.sort();
console.log(numbers);



// 12. Sort an array of names alphabetically using sort().
let names = ['Zara', 'Ali', 'Mona', 'John'];
names.sort();
console.log(names);


// 13. Reverse the order of an array of numbers using reverse().
let numberarray = [1, 2, 3, 4, 5];
numberarray.reverse();
console.log(numberarray);

// 14. Use indexOf() to find the index of "Blue" in a colors array.
let colorArray = ['Red', 'Green', 'Blue', 'Yellow'];
colorArray.indexOf(`blue`)
console.log(colorArray);

// 15. Add three new items to an empty array using push().
let emptyarry = [];
emptyarry.push (`item1` , `item2` , `item3`)
console.log(emptyarry);

// 16. Remove the middle item from an array of 5 numbers using splice().
let numArray = [10, 20, 30, 40, 50];
numArray.splice (2 , 1)
console.log(numArray);


// 17. Create a string "HTML CSS JavaScript" and convert it to an array using split().
let techString = "HTML CSS JavaScript";
let techArray = techString.split (" ")
console.log(techArray);


// 18. Create an array ['a', 'b', 'c'], reverse it, then join it with - in between.
let letters = ['a', 'b', 'c'];
letters.reverse();
let joinedLetters = letters.join ("-")
console.log(joinedLetters);



// 19. Check if "Karachi" exists in an array using indexOf() and show its index.
let citiesArray = ['Lahore', 'Islamabad', 'Karachi', 'Quetta'];
let index = citiesArray.indexOf("Karachi");
console.log(index);


// 20. Concatenate two arrays of even and odd numbers using concat() and then reverse
// them.
// cant solve this question


