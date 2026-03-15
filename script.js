// Array of words to type out
const texts = ["STUDENT", "LEARNER", "PUPIL"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);
    
    // Select the element and add the letter
    document.getElementById("typewriter-text").textContent = letter;
    
    // Check if the word is complete
    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 2000); // Wait 2 seconds before typing the next word
    } else {
        setTimeout(type, 150); // Speed of typing each letter
    }
}

// Start the typing effect when the window loads
window.onload = type;