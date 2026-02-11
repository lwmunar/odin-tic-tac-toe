const game = (function() {

    let board = [];

    let boardSetup = () => {

        board = [[,,],[,,],[,,]];

    };

    let boardUpdate = (player, value) => {

        let symbol = player.getSymbol();

        //Once DOM is added, assume no incorrect row/column pair:
        switch (value) {

            case "1":
                board[0][0] = symbol;
            break;

            case "2":
                board[0][1] = symbol;
            break;

            case "3":
                board[0][2] = symbol;
            break;

            case "4":
                board[1][0] = symbol;
            break;

            case "5":
                board[1][1] = symbol;
            break;

            case "6":
                board[1][2] = symbol;
            break;

            case "7":
                board[2][0] = symbol;
            break;

            case "8":
                board[2][1] = symbol;
            break;

            case "9":
                board[2][2] = symbol;
            break;

            default:
            break;
        }

        return boardCheck(player);

    };

    let boardCheck = (player) => {

        let winner = false;

        for (let i=0; i<3; i++) {

            //row win
            if (board[i][0] === board[i][1] && board[i][1] === board[i][2]) {

                if (board[i][0] != undefined) {

                    // console.log(`Winner: ${board[i][0]}`);
                    winner = true;
                }
            }

            //column win
            if (board[0][i] === board[1][i] && board[1][i] === board[2][i]) {

                if (board[0][i] != undefined) {

                    // console.log(`Winner: ${board[0][i]}`);
                    winner = true;
                }
            }
        }

        //diagonal win
        if ((board[0][0] === board[1][1] && board[1][1] === board[2][2]) ||
            (board[0][2] === board[1][1] && board[1][1] === board[2][0])) {

                if (board[1][1] != undefined) {

                    // console.log(`Winner: ${board[1][1]}`);
                    winner = true;
                }
        }

        if (winner == true) {
            player.scoreUpdate();
        }

        // return if someone wins
        return winner;

    };

    let displayBoard = () => {

        console.log(board);
    }

    return {boardSetup, boardUpdate, boardCheck, displayBoard};

})();


function createPlayer (name, symbol, state) {

    let score = 0;
    let defaultState = state;
    let playerSymbol = symbol;
    let playerName = name;
    let playerTurn = state;

    let getName = () => {
        return playerName;
    };

    let getSymbol = () => {
        return playerSymbol;
    };

    let scoreUpdate = () => {
        score++;
    };

    let scoreDisplay = () => {
        return score;
    };

    let checkTurn = () => {
        return playerTurn;
    }

    let changeTurn = () => {
        playerTurn = !playerTurn;
    }

    let defaultTurn = () => {
        playerTurn = defaultState;
    }

    return {getName, getSymbol, scoreUpdate, scoreDisplay, checkTurn, changeTurn, defaultTurn, defaultState};
}



function gameStart() {

    function gameSequence() {

        if (playerX.checkTurn()) {

            winner = game.boardUpdate(playerX, this.value);

            this.classList.add("x");
            this.textContent = "X";

            if (winner) {
                gameDisplay.textContent = `${playerX.getName()} wins!`;

                playerOneScore.textContent = playerX.scoreDisplay();

                gameSpace.forEach(item=>{
                    item.removeEventListener("click", gameSequence);
                });
                
                return;

            }
            else {
                gameDisplay.textContent = `${playerO.getName()}'s turn`;
                playerX.changeTurn();

                playerO.changeTurn();
            }

        }
        else if (playerO.checkTurn()) {

            winner = game.boardUpdate(playerO, this.value);

            this.classList.add("o");
            this.textContent = "O";

            if (winner) {
                gameDisplay.textContent = `${playerO.getName()} wins!`;

                playerTwoScore.textContent = playerO.scoreDisplay();

                gameSpace.forEach(item=>{
                    item.removeEventListener("click", gameSequence);
                });

                return;

            }
            else {
                gameDisplay.textContent = `${playerX.getName()}'s turn`;
                playerO.changeTurn();

                playerX.changeTurn();
            }

    }

    this.setAttribute("disabled","");
    // game.displayBoard();
    
    }

    game.boardSetup();
    // console.log("X",playerX.defaultState);
    // console.log("O",playerO.defaultState);

    playerX.defaultTurn();
    playerO.defaultTurn();


    let winner = false;
    

    let gameSpace = document.querySelectorAll("button.space");
    let gameDisplay = document.querySelector("div.display");

    let playerOneName = document.querySelector(".player1 .name");
    let playerOneScore = document.querySelector(".player1 .score");
    
    let playerTwoName = document.querySelector(".player2 .name");
    let playerTwoScore = document.querySelector(".player2 .score");

    playerOneName.textContent = playerX.getName();
    playerOneScore.textContent = playerX.scoreDisplay();

    playerTwoName.textContent = playerO.getName();
    playerTwoScore.textContent = playerO.scoreDisplay();


    gameSpace.forEach(item=>{
        // item.removeEventListener("click", gameSequence);
        item.classList.remove("o","x");
        item.removeAttribute("disabled");
        item.textContent = "";
    });


    gameDisplay.textContent = `${playerX.getName()}'s turn`;

    gameSpace.forEach(item=>{

        item.addEventListener("click", gameSequence);

    });

}

let playerX = createPlayer("John Wick","X", true);
// let playerX = createPlayer("X", "X", true);
let playerO = createPlayer("Jack Reacher","O", false);
// let playerO = createPlayer("O", "O", false);

gameStart();

let gameStartBtn = document.querySelector("button#start");

gameStartBtn.addEventListener("click", gameStart);



