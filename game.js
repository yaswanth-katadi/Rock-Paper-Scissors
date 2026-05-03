let wins = 0;
let losses = 0;
let ties = 0;

function play(playerChoice) {
const choices = ['rock', 'paper', 'scissors'];

const randomNumber = Math.floor(Math.random() * 3);
const computerChoice = choices[randomNumber];

let resultMessage = document.getElementById("result-message");

if (playerChoice === computerChoice) {
ties++;
resultMessage.innerHTML = "You both chose " + playerChoice + ". It's a Tie!";
resultMessage.style.color = "#aaaaaa";
} else if (
(playerChoice === "rock" && computerChoice === "scissors") ||
(playerChoice === "paper" && computerChoice === "rock") ||
(playerChoice === "scissors" && computerChoice === "paper")
) {
wins++;
resultMessage.innerHTML = "Computer chose " + computerChoice + ". You Win!";
resultMessage.style.color = "#00ff88";
} else {
losses++;
resultMessage.innerHTML = "Computer chose " + computerChoice + ". You Lose!";
resultMessage.style.color = "#ff4d4d";
}

document.getElementById("wins").innerHTML = wins;
document.getElementById("losses").innerHTML = losses;
document.getElementById("ties").innerHTML = ties;
}

function resetGame() {
wins = 0;
losses = 0;
ties = 0;

document.getElementById("wins").innerHTML = wins;
document.getElementById("losses").innerHTML = losses;
document.getElementById("ties").innerHTML = ties;

let resultMessage = document.getElementById("result-message");
resultMessage.innerHTML = "Let's Play!";
resultMessage.style.color = "#ffffff";
}
