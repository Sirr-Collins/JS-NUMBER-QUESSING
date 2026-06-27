// Step 1 Check: Confirming the file is linked properly
console.log("Hello World"); 

// Step 6: Wrapper function for the entire game
function playGame() {
    
    // Step 4: Declare the players' score variables inside the game scope
    let humanScore = 0;
    let computerScore = 0;

    // Step 2: Logic to get the computer choice (No arrays used)
    function getComputerChoice() {
        // Math.random() returns a number between 0 and 1
        const randomNumber = Math.random();
        
        if (randomNumber < 0.33) {
            return "rock";
        } else if (randomNumber < 0.66) {
            return "paper";
        } else {
            return "scissors";
        }
    }

    // Step 3: Logic to get the human choice
    function getHumanChoice() {
        // Using prompt to ask the user for their choice
        const choice = prompt("Round starting! Enter 'Rock', 'Paper', or 'Scissors':");
        return choice;
    }

    // Step 5: Logic to play a single round
    function playRound(humanChoice, computerChoice) {
        // Make the human choice case-insensitive (e.g., handles "ROCK", "RocK")
        // We also check if humanChoice is null in case the user hits "Cancel" on the prompt
        if (!humanChoice) {
            console.log("You canceled the prompt. Round skipped!");
            return; 
        }
        
        const humanSelection = humanChoice.toLowerCase();
        const computerSelection = computerChoice.toLowerCase();

        // Determine the winner and increment the corresponding score variable
        if (humanSelection === computerSelection) {
            console.log(`It's a tie! Both players chose ${humanSelection}.`);
        } else if (
            (humanSelection === "rock" && computerSelection === "scissors") ||
            (humanSelection === "paper" && computerSelection === "rock") ||
            (humanSelection === "scissors" && computerSelection === "paper")
        ) {
            humanScore++; // Increment human score
            console.log(`You win! ${humanSelection} beats ${computerSelection}.`);
        } else {
            computerScore++; // Increment computer score
            console.log(`You lose! ${computerSelection} beats ${humanSelection}.`);
        }
    }

    // Step 6 continued: Play exactly 5 rounds using a loop
    for (let i = 0; i < 5; i++) {
        console.log(`\n--- Round ${i + 1} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
        console.log(`Current Score - You: ${humanScore} | Computer: ${computerScore}`);
    }

    // Declare the final winner after 5 rounds
    console.log("\n====== FINAL RESULTS ======");
    if (humanScore > computerScore) {
        console.log(`Congratulations! You won the game ${humanScore} to ${computerScore}!`);
    } else if (computerScore > humanScore) {
        console.log(`Game over. The computer won ${computerScore} to ${humanScore}.`);
    } else {
        console.log(`It's a dead heat! The game ended in a ${humanScore}-${computerScore} tie.`);
    }
}

// Start the game!
playGame();