const gridElement = document.getElementById('grid');
const timerElement = document.getElementById('timer');
const mistakesElement = document.getElementById('mistakes');
const messageElement = document.getElementById('message');

let currentBoard = [];
let solution = [];
let selectedCell = null;
let mistakes = 0;
let seconds = 0;
let timerInterval;

const games = [
    { s: "53..7....6..195....98....6.8...6...34..8.3..17...2...6.6....28...419..5....8..79", sol: "534678912672195348198342567859761423426853791713924856961537284287419635345286179" },
    { s: "000260701680070090190004500820100040004602900050003028009300074040050036703018000", sol: "435269781682571493197834562826195347374682915951743628519326874248957136763418259" },
    { s: "000600400700003600000091080000000000050180003000306045040200060903000000020000100", sol: "581672439792453618364891582436527981257189643189346245845213769913764852628935174" },
    { s: "200080300060070084030500209000105408000000000402706000301007040720040060004010003", sol: "254689317965371284138524279673195428589423671412736895391267548725841963864915723" },
    { s: "000006000059000008000040000045000000000307000000000160000050000200000380000600000", sol: "438526791759132468621748539145269873862317945973485162386951247217894386594673214" },
    { s: "000000000000000000000000000000000000000000000000000000000000000000000000000000000", sol: "123456789456789123789123456231564897564897231897231564312645978645978312978312645" }, // Dummy easy
    { s: "003020600900305001001806400008102900700000008006708200002609500800203009005010300", sol: "483921657967345821251876493548132976729564138136798245372689514814253769695417382" },
    { s: "020608050580009700000040000370000500600000004008000013000020000009800036010306090", sol: "123678459584239761967145382371462598695783214428951673836524917759812436214396875" },
    { s: "000000000000000000000000000000000000000000000000000000000000000000000000000000000", sol: "987654321654321987321987654897654321564321897231897564789564231456231789123789456" }, // Dummy easy 2
    { s: "100000000002000000000300000000040000000005000000000600000000070000000008000000009", sol: "147258369258369147369147258471258369582369147693471258714725836982583691479369147258" }
];

function loadRandomGame() {
    const game = games[Math.floor(Math.random() * games.length)];
    currentBoard = stringTo2DArray(game.s);
    solution = stringTo2DArray(game.sol);
    
    mistakes = 0;
    seconds = 0;
    mistakesElement.innerText = "0/3";
    messageElement.innerText = "";
    selectedCell = null;
    
    clearInterval(timerInterval);
    startTimer();
    renderBoard();
}

function stringTo2DArray(str) {
    let arr = [];
    for (let i = 0; i < 9; i++) {
        arr.push(str.slice(i * 9, i * 9 + 9).split('').map(char => char === '.' || char === '0' ? 0 : parseInt(char)));
    }
    return arr;
}

function renderBoard() {
    gridElement.innerHTML = "";
    currentBoard.forEach((row, r) => {
        row.forEach((val, c) => {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            if (val !== 0) {
                cell.innerText = val;
                cell.classList.add('fixed');
            } else {
                cell.addEventListener('click', () => selectCell(cell, r, c));
            }
            cell.dataset.row = r;
            cell.dataset.col = c;
            gridElement.appendChild(cell);
        });
    });
}

function selectCell(cell, r, c) {
    if (selectedCell) selectedCell.classList.remove('selected');
    selectedCell = cell;
    cell.classList.add('selected');
}

function inputNumber(num) {
    if (!selectedCell || selectedCell.classList.contains('fixed')) return;

    const r = parseInt(selectedCell.dataset.row);
    const c = parseInt(selectedCell.dataset.col);

    if (num !== 0 && num != solution[r][c]) {
        mistakes++;
        mistakesElement.innerText = `${mistakes}/3`;
        messageElement.innerText = "Oh no! Wrong number 🌸";
        if (mistakes >= 3) {
            messageElement.innerText = "Game Over! Try a new one? ✨";
            clearInterval(timerInterval);
        }
    } else {
        currentBoard[r][c] = num;
        selectedCell.innerText = num === 0 ? "" : num;
        messageElement.innerText = "";
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        seconds++;
        let mins = Math.floor(seconds / 60);
        let secs = seconds % 60;
        timerElement.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
}

function checkSolution() {
    const isComplete = currentBoard.every((row, r) => row.every((val, c) => val === solution[r][c]));
    if (isComplete) {
        clearInterval(timerInterval);
        messageElement.innerText = "YAY! You solved it! 🎉";
    } else {
        messageElement.innerText = "Keep going, you're doing great! 🌸";
    }
}

loadRandomGame();