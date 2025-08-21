const result = document.querySelector('.result')
const myScore = document.querySelector('.humanScore')
const robotScore = document.querySelector('#robotScore')
let humanscoreNumber = 0
let robotscoreNumber = 0 


const playHuman = (humanchoice) => {
    playTheGame(humanchoice, playmachine())
}

const playmachine = () => {
    const choices = ['rock', 'paper', 'scissors']
    const ramdomNumber = Math.floor(Math.random() * 3)
    return choices[ramdomNumber]
}

const playTheGame = (human, machine) => {

    
    if (human === machine) {
        result.innerHTML = 'Deu empate!'
    } else if ((human === 'paper' && machine === 'rock')
        || (human === 'rock' && machine === 'scissors') ||
        (human === 'scissors' && machine === 'paper')) {
            humanscoreNumber++
            myScore.innerHTML= humanscoreNumber
            result.innerHTML = 'Você ganhou!!!'
    } else {
        robotscoreNumber++
        robotScore.innerHTML= robotscoreNumber
        result.innerHTML = 'Você Perdeu para o Robo!'
    }
}

