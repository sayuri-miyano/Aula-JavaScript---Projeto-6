const result = document.querySelector('.result')
const yourScore = document.querySelector('.human')
const machineScore = document.querySelector('.machine')

let humanScoreNumber = 0
let machineScoreNumber = 0

const playHuman = (humanChoice) => {
    const machineChoice = playMachine()

    playTheGame(humanChoice, machineChoice)

    openModal(humanChoice, machineChoice)
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissor']
    const randomNumber = Math.floor(Math.random() * 3)
    return choices[randomNumber]
}

const playTheGame = (human, machine) => {

    if (human === machine) {
        result.innerHTML = "Deu Empate!"
    } 
    else if (
        (human === 'paper' && machine === 'rock') ||
        (human === 'rock' && machine === 'scissor') ||
        (human === 'scissor' && machine === 'paper')
    ) {
        humanScoreNumber++
        yourScore.innerHTML = humanScoreNumber
        result.innerHTML = "Você Ganhou!"
    } 
    else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = "Você Perdeu para a Alexa!"
    }
}
function openModal(human, machine) {
    document.getElementById("human-choice").textContent = formatChoice(human)
    document.getElementById("machine-choice").textContent = formatChoice(machine)
    document.getElementById("round-result").textContent = result.innerHTML

    document.getElementById("modal").style.display = "flex"
}

function closeModal() {
    document.getElementById("modal").style.display = "none"
}

// transforma rock → 👊 Pedra
function formatChoice(choice) {
    if (choice === "rock") return "👊 Pedra"
    if (choice === "paper") return "🖐 Papel"
    if (choice === "scissor") return "✌ Tesoura"
}

