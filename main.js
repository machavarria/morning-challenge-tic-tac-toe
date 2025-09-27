const board = document.querySelector('#gameBoard');
const turn = document.querySelector('#playerTurn');
const playBoard = ["", "", "", "", "", "", "", "", "",];
const squares = document.querySelectorAll(".square");
const restart = document.querySelector('#restart');
const winCombination = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
]

let currentPlayer = 'X';
let stillPlaying = true;

turn.textContent = "X goes first";


for (let i = 0; i < squares.length; i++){
    squares[i].addEventListener('click', takeTurn); //'takeTurn' is being used for when you click on a square//
}

restart.addEventListener('click', restartGame);

function takeTurn(place){
    const spot = place.target.dataset.indexBlock;
    if(!stillPlaying || playBoard[spot] !== '')
    return

    playBoard[spot] = currentPlayer;
    place.target.textContent = currentPlayer;



    if (whoWon()){
        turn.textContent = `Congrats ${currentPlayer} wins!`;
        stillPlaying = false;
        return;
    } if (itsATie()){
        turn.textContent = "Opps, it's a tie...";
        stillPlaying = false;
        return;
    }changePlayer();
}

function whoWon(){
    for (let i = 0; i < winCombination.length; i++){
        const [first, second, third] = winCombination[i];
        if (playBoard[first] && playBoard[first] === playBoard[second] && playBoard[first] === playBoard[third]){
            return true;
        }
    }return false;
}

// Used google gemini to help me figure out to make the board understand if the spots had the same mark in a row then it can know if the player won//


function itsATie(){
    return playBoard.every(spot => spot !== '');
}


function changePlayer(){
    currentPlayer = (currentPlayer == 'X') ? 'O' : 'X';
    turn.textContent = `${currentPlayer}'s turn`;
}

// Asked google gemini questions to figure out how I could swap turns for players//

function restartGame(){
    for (let i = 0; i < playBoard.length; i++){
        playBoard[i] = "";
    }for (let i = 0; i < squares.length; i++){
        squares[i].textContent = "";
    }currentPlayer = 'X';
    stillPlaying = true;
    turn.textContent = 'X goes first';
}