let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#computer-score");

const gencompChoice = () => {
    const options = ["rock", "paper", "scissors"];     //rock, paper, scissors
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx]
}

const DrawGame = () => {
    console.log("game was draw");
    msg.innerText = "Game was Draw. Play again"
}

const showWinner = (userWin, UserChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win!!! 🏆 Your ${UserChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green"
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lose! 😢 ${compChoice} beats your ${UserChoice}`
        msg.style.backgroundColor = "red"
    }
}

const playGame = (UserChoice) => {
    console.log("user choice = ", UserChoice);
    //Generate computer choice
    const compChoice = gencompChoice();
    console.log("computer choice = ", compChoice);

    if(UserChoice === compChoice) {
        //Draw Game
        DrawGame();
    } else {
        let userWin = true;
        if(UserChoice === "rock") {
            // scissors, paper
            userWin = compChoice === "paper" ? false : true;
        } else if(UserChoice === "paper") {
            //rock, scissors
            userWin = compChoice === "rock" ? true : false;
        } else {
            // rock, paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, UserChoice, compChoice);
    }
}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const UserChoice = choice.getAttribute("id");
        playGame(UserChoice);
    })
})