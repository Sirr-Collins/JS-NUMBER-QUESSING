// // Step 1 Check: Confirming the file is linked properly
// console.log("Hello World"); 

// // Step 6: Wrapper function for the entire game
// function playGame() {
    
//     // Step 4: Declare the players' score variables inside the game scope
//     let humanScore = 0;
//     let computerScore = 0;

//     // Step 2: Logic to get the computer choice (No arrays used)
//     function getComputerChoice() {
//         // Math.random() returns a number between 0 and 1
//         const randomNumber = Math.random();
        
//         if (randomNumber < 0.33) {
//             return "rock";
//         } else if (randomNumber < 0.66) {
//             return "paper";
//         } else {
//             return "scissors";
//         }
//     }

//     // Step 3: Logic to get the human choice
//     function getHumanChoice() {
//         // Using prompt to ask the user for their choice
//         const choice = prompt("Round starting! Enter 'Rock', 'Paper', or 'Scissors':");
//         return choice;
//     }

//     // Step 5: Logic to play a single round
//     function playRound(humanChoice, computerChoice) {
//         // Make the human choice case-insensitive (e.g., handles "ROCK", "RocK")
//         // We also check if humanChoice is null in case the user hits "Cancel" on the prompt
//         if (!humanChoice) {
//             console.log("You canceled the prompt. Round skipped!");
//             return; 
//         }
        
//         let humanSelection = document.querySelector("#buttons");

//         humanSelection.addEventListener('click', (event) => {
//             let target = event.target;

//             switch(target.id) {
//                 case 'but1':
//                     return 'rock';
//                     break;

//                 case 'but2':
//                     return 'paper';
//                     break;

//                 case 'but3':
//                     return 'scissors';
//                     break;
//             }

//         })

    
//         const computerSelection = computerChoice.toLowerCase();

//         // Determine the winner and increment the corresponding score variable
//         if (humanSelection === computerSelection) {
//             console.log(`It's a tie! Both players chose ${humanSelection}.`);
//         } else if (
//             (humanSelection === "rock" && computerSelection === "scissors") ||
//             (humanSelection === "paper" && computerSelection === "rock") ||
//             (humanSelection === "scissors" && computerSelection === "paper")
//         ) {
//             humanScore++; // Increment human score
//             console.log(`You win! ${humanSelection} beats ${computerSelection}.`);
//         } else {
//             computerScore++; // Increment computer score
//             console.log(`You lose! ${computerSelection} beats ${humanSelection}.`);
//         }
//     }

//     // Step 6 continued: Play exactly 5 rounds using a loop
//     // for (let i = 0; i < 5; i++) {
//     //     console.log(`\n--- Round ${i + 1} ---`);
//     //     const humanSelection = getHumanChoice();
//     //     const computerSelection = getComputerChoice();
        
//     //     playRound(humanSelection, computerSelection);
//     //     console.log(`Current Score - You: ${humanScore} | Computer: ${computerScore}`);
//     // }

//     // Declare the final winner after 5 rounds
//     console.log("\n====== FINAL RESULTS ======");
//     if (humanScore > computerScore) {
//         console.log(`Congratulations! You won the game ${humanScore} to ${computerScore}!`);
//     } else if (computerScore > humanScore) {
//         console.log(`Game over. The computer won ${computerScore} to ${humanScore}.`);
//     } else {
//         console.log(`It's a dead heat! The game ended in a ${humanScore}-${computerScore} tie.`);
//     }
// }

// const doc = document.querySelector('body'); //ref to append on

// const div = document.createElement("div");


// // Start the game!
// playGame();




// 1. Initialise the game state variables
let playerScore = 0;
let computerScore = 0;
const winningScore = 5;

// 2. Select the parent container from the HTML
const gameContainer = document.getElementById('game-container');

// 3. Create the UI elements using DOM methods
const buttonContainer = document.createElement('div');
const rockBtn = document.createElement('button');
const paperBtn = document.createElement('button');
const scissorsBtn = document.createElement('button');
const resultsDiv = document.createElement('div');

// Set text content for buttons
rockBtn.textContent = 'Rock';
paperBtn.textContent = 'Paper';
scissorsBtn.textContent = 'Scissors';

// Structure the elements in the DOM
buttonContainer.appendChild(rockBtn);
buttonContainer.appendChild(paperBtn);
buttonContainer.appendChild(scissorsBtn);
gameContainer.appendChild(buttonContainer);
gameContainer.appendChild(resultsDiv);

// Style the results div slightly for readability
resultsDiv.style.marginTop = '20px';
resultsDiv.style.whiteSpace = 'pre-line'; // Respects newlines (\n) in textContent

// 4. Helper function to generate computer choice
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// 5. The playRound function modified to update the DOM instead of console.log
function playRound(playerSelection) {
    // If the game is already over, prevent further playing until a reset
    if (playerScore >= winningScore || computerScore >= winningScore) {
        return; 
    }

    const computerSelection = getComputerChoice();
    const pSelect = playerSelection.toLowerCase();
    let roundResultMessage = '';

    // Determine round outcome
    if (pSelect === computerSelection) {
        roundResultMessage = `It's a tie! Both chose ${playerSelection}.`;
    } else if (
        (pSelect === 'rock' && computerSelection === 'scissors') ||
        (pSelect === 'paper' && computerSelection === 'rock') ||
        (pSelect === 'scissors' && computerSelection === 'paper')
    ) {
        playerScore++;
        roundResultMessage = `You win this round! ${playerSelection} beats ${computerSelection}.`;
    } else {
        computerScore++;
        roundResultMessage = `You lose this round! ${computerSelection} beats ${playerSelection}.`;
    }

    // Update the DOM display with current status
    updateDisplay(roundResultMessage);
}

// 6. Helper function to update text and check for the final winner
function updateDisplay(roundMessage) {
    let scoreText = `Current Score — Player: ${playerScore} | Computer: ${computerScore}`;
    
    // Check if someone reached 5 points
    if (playerScore === winningScore) {
        scoreText += `\n\n Congratulations! You won the game by reaching ${winningScore} points!`;
        disableButtons();
    } else if (computerScore === winningScore) {
        scoreText += `\n\n Game Over! The Computer won the game by reaching ${winningScore} points.`;
        disableButtons();
    }

    // Update the UI text safely
    resultsDiv.textContent = `${roundMessage}\n${scoreText}`;
}

// Helper to disable buttons when the game ends
function disableButtons() {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
    
    // Add a reset button dynamically
    const resetBtn = document.createElement('button');
    resetBtn.textContent = 'Play Again';
    resetBtn.style.marginTop = '15px';
    resetBtn.addEventListener('click', () => location.reload());
    resultsDiv.appendChild(resetBtn);
}

// 7. Add event listeners to the buttons to trigger the rounds
rockBtn.addEventListener('click', () => playRound('Rock'));
paperBtn.addEventListener('click', () => playRound('Paper'));
scissorsBtn.addEventListener('click', () => playRound('Scissors'));
