const secretNumber = Math.floor(Math.random() * 100) + 1;//Computer -generated
let userInput = require('readline-sync');
let attempts = 0;
 console.log(`i'm thinking of a number between one and 100...`);
function playGame() {
while(attempts<99){
    guess = Number(userInput.question('Enter your guess ')); 
    attempts++;
    
 if (guess < secretNumber || guess > secretNumber) {
    console.log("You have guessed incorrectly, try again");
    console.log(`You have attempted ${attempts} times `)
    // attempts++;
} else if (guess === secretNumber) {
    console.log("you have guessed correctly, congratulations");
    console.log(`You have attempted ${attempts} times `)
    break;
}
 }
}
console.log(playGame)