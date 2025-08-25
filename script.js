/**
 * Assignment: Mastering JavaScript Fundamentals
 * This file contains all the code for the four parts of the assignment:
 * Part 1: Variables, Conditionals, and User Input
 * Part 2: Functions
 * Part 3: Loops
 * Part 4: DOM Manipulation
 */

// --- Part 1: Variables, Conditionals & User Input ---
console.log("--- Part 1: Variables, Conditionals & User Input ---");

// Select the button and input elements from the HTML
const checkNumberBtn = document.getElementById('checkNumberBtn');
const numberInput = document.getElementById('numberInput');
const resultMessage = document.getElementById('resultMessage');

// Add a click event listener to the button
checkNumberBtn.addEventListener('click', () => {
    // Get the value from the input and convert it to a number
    let userInput = numberInput.value;

    // Use a conditional statement to check if the input is a valid number
    if (userInput === "" || isNaN(userInput)) {
        resultMessage.textContent = "Please enter a valid number!";
        resultMessage.style.color = "red";
        return; // Stop the function if the input is invalid
    }

    let number = parseInt(userInput);

    // Use the isEven() function from Part 2 to check the number
    if (isEven(number)) {
        resultMessage.textContent = `The number ${number} is even.`;
        resultMessage.style.color = "green";
    } else {
        resultMessage.textContent = `The number ${number} is odd.`;
        resultMessage.style.color = "blue";
    }

    // Use the countdownLoop() function from Part 3
    countdownLoop(number);
});

// --- Part 2: JavaScript Functions ---
console.log("--- Part 2: JavaScript Functions ---");

/**
 * Custom Function 1: Checks if a number is even.
 * @param {number} num - The number to check.
 * @returns {boolean} True if the number is even, otherwise false.
 */
function isEven(num) {
    // The modulo operator (%) returns the remainder of a division.
    // If a number divided by 2 has a remainder of 0, it is even.
    return num % 2 === 0;
}

/**
 * Custom Function 2: Toggles the style of an element.
 * @param {HTMLElement} element - The DOM element to apply styles to.
 */
function toggleStyle(element) {
    // Check if the element has the 'toggled' class
    if (element.classList.contains('toggled')) {
        // If it does, remove the class and reset styles
        element.classList.remove('toggled');
        element.style.color = 'black';
        element.style.fontStyle = 'normal';
    } else {
        // If it doesn't, add the class and apply new styles
        element.classList.add('toggled');
        element.style.color = 'purple';
        element.style.fontStyle = 'italic';
    }
}

// --- Part 3: JavaScript Loops ---
console.log("--- Part 3: JavaScript Loops ---");

/**
 * Loop Example 1: Generates a dynamic list of programming languages using a forEach loop.
 */
function generateLanguageList() {
    const languages = ["JavaScript", "Python", "Java", "C++", "Go"];
    const languagesList = document.getElementById('languagesList');

    // Clear any existing list items to prevent duplication
    languagesList.innerHTML = '';

    // Iterate through the array using forEach
    languages.forEach(language => {
        // Create a new list item element
        const listItem = document.createElement('li');
        // Set its text content
        listItem.textContent = language;
        // Append the new list item to the unordered list
        languagesList.appendChild(listItem);
    });
}

// Call the function when the script loads to populate the list
generateLanguageList();

/**
 * Loop Example 2: Simulates a countdown using a for loop.
 * This is called from the Part 1 section.
 * @param {number} start - The number to start the countdown from.
 */
function countdownLoop(start) {
    console.log("--- Countdown ---");
    // Use a for loop to count down from the starting number
    for (let i = start; i >= 0; i--) {
        console.log(i);
    }
    console.log("Liftoff!");
}

// --- Part 4: Mastering the DOM with JavaScript ---
console.log("--- Part 4: Mastering the DOM with JavaScript ---");

// DOM Interaction 1: Toggling style on an element
const toggleStyleBtn = document.getElementById('toggleStyleBtn');
const toggleText = document.getElementById('toggleText');

// Add a click event listener to the button
toggleStyleBtn.addEventListener('click', () => {
    // Use the reusable function from Part 2 to toggle the text style
    toggleStyle(toggleText);
});

// DOM Interaction 2: Creating a new element on the fly
const createElementBtn = document.getElementById('createElementBtn');
const createElText = document.getElementById('createElText');

// Add a click event listener to the button
createElementBtn.addEventListener('click', () => {
    // Create a new paragraph element
    const newParagraph = document.createElement('p');
    // Set its text content
    newParagraph.textContent = "This paragraph was dynamically created!";
    // Add some style
    newParagraph.style.fontStyle = 'italic';
    newParagraph.style.marginTop = '10px';

    // Find the parent element to append the new element to
    const parentSection = createElText.closest('section');

    // Append the new paragraph to the section
    parentSection.appendChild(newParagraph);
});

// DOM Interaction 3: Modifying text content (from Part 1)
// The `resultMessage.textContent` modification in Part 1 is a direct example of
// changing an element's content based on user input and logic.