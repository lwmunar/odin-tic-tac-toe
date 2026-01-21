const game = (function() {

    let board = [];

    let boardSetup = () => {

        board = [[,,],[,,],[,,]];
    };

    let boardUpdate = (symbol, row, column) => {

        //Once DOM is added, assume no incorrect row/column pair:

        if (row >= 0 && row < 3 && column >=0 && column < 3) {

            if (board[row][column] === undefined) {

                board[row][column] = symbol;
            }
            else {

                console.log("Box is already occupied");
                // boardUpdate();
            }
        }
        else {

            console.log("Wtf was that move? You playing 4D tic-tac-toe or something?");
            // boardUpdate();
        }

        console.log(
            `
            |${board[0][0]}|${board[0][1]}|${board[0][2]}|
            |${board[1][0]}|${board[1][1]}|${board[1][2]}|
            |${board[2][0]}|${board[2][1]}|${board[2][2]}|
            `
        );

    };

    let boardCheck = (player) => {

        let winner = false;

        for (let i=0; i<3; i++) {

            //row win
            if (board[i][0] === board[i][1] && board[i][1] === board[i][2]) {

                if (board[i][0] != undefined) {

                    console.log(`Winner: ${board[i][0]}`);
                    winner = true;
                }
            }

            //column win
            if (board[0][i] === board[1][i] && board[1][i] === board[2][i]) {

                if (board[0][i] != undefined) {

                    console.log(`Winner: ${board[0][i]}`);
                    winner = true;
                }
            }
        }

        //diag win
        if ((board[0][0] === board[1][1] && board[1][1] === board[2][2]) ||
            (board[0][2] === board[1][1] && board[1][1] === board[2][0])) {

                if (board[1][1] != undefined) {

                    console.log(`Winner: ${board[1][1]}`);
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


function createPlayer (name, symbol) {

    let score = 0;
    let playerSymbol = symbol;
    let playerName = name;

    let displayName = () => {

        console.log(playerName);
    };

    let playerMove = (row, column) => {

        game.boardUpdate(playerSymbol, row, column);
    };

    let scoreUpdate = () => {
        score++;
    };

    let scoreDisplay = () => {
        return score;
    };

    return {displayName, playerMove, scoreUpdate, scoreDisplay};
}

function gameSequence() {

    let winner = false;
    let turnCounter = 0;

    while (!winner && turnCounter < 10) {

        turnCounter++;

        if (turnCounter % 2 != 0) {
            console.log(turnCounter);
            //playerA moves
            playerA.playerMove(window.prompt("Row",0),window.prompt("Column",0));
            winner = game.boardCheck(playerA);
            
        }
        else {
            console.log(turnCounter);
            //playerB moves
            playerB.playerMove(window.prompt("Row",0),window.prompt("Column",0));

        }

    
    }

    console.log(winner);

    
}

let playerA = createPlayer("John Wick","X");
let playerB = createPlayer("Jack Reacher","O");

game.boardSetup();
// gameSequence();
