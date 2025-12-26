const gridElement = document.getElementById('grid');
const timerElement = document.getElementById('timer');
const mistakesElement = document.getElementById('mistakes');
const messageElement = document.getElementById('message');

const games = [
    { s: "530070000600195000098000060800060003400803001700020006060000280000419005000080079", sol: "534678912672195348198342567859761423426853791713924856961537284287419635345286179" },
    { s: "000260701680070090190004500820100040004602900050003028009300074040050036703018000", sol: "435269781682571493197834562826195347374682915951743628519326874248957136763418259" },
    { s: "003020600900305001001806400008102900700000008006708200002609500800203009005010300", sol: "483921657967345821251876493548132976729564138136798245372689514814253769695417382" },
    { s: "200080300060070084030500209000105408000000000402706000301007040720040060004010003", sol: "254689317965371284138524279673195428589423671412736895391267548725841963864915723" },
    { s: "000006000059000008000040000045000000000307000000000160000050000200000380000600000", sol: "438526791759132468621748539145269873862317945973485162386951247217894386594673214" },
    { s: "020608050580009700000040000370000500600000004008000013000020000009800036010306090", sol: "123678459584239761967145382371462598695783214428951673836524917759812436214396875" },
    { s: "000600400700003600000091080000000000050180003000306045040200060903000000020000100", sol: "581672439792453618364891582436527981257189643189346245845213769913764852628935174" },
    { s: "000000085000210009960080100500800016040000070210003008003050091100034000790000000", sol: "324976851857219346961485127579824613643198275218563497432751698185634972796342581" },
    { s: "000041000060000030080000501410002000007000300000500012905000070040000020000320000", sol: "372941658561872934489635127413792865827156349659483712935214678148567293796328541" },
    { s: "000000000000000000000000000000000000000000000000000000000000000000000000000000000", sol: "123456789456789123789123456231564897564897231897231564312645978645978312978312645" }
];

let board = [], solution = [], selected = null, mistakes = 0, seconds = 0, timer;

function startNewGame() {
    const game = games[Math.floor(Math.random() * games.length)];
    board = game.s.split('').map(v => v === '0' || v === '.' ? 0 : parseInt(v));
    solution = game.sol.split('').map(v => parseInt(v));
    mistakes = 0; seconds = 0;
    mistakesElement.innerText = "0/3";
    messageElement.innerText = "";
    selected = null;
    clearInterval(timer);
    startTimer();
    render();
}

function render() {
    gridElement.innerHTML = "";
    board.forEach((val, i) => {
        const cell = document.createElement('div');
        cell.className = 'cell' + (val !== 0 ? ' fixed' : '');
        cell.innerText = val !== 0 ? val : "";
        cell.onclick = () => {
            document.querySelectorAll('.cell').forEach(c => c.classList.remove('selected'));
            cell.classList.add('selected');
            selected = i;
        };
        gridElement.appendChild(cell);
    });
}

function handleInput(num) {
    if (selected === null) return;
    const cells = document.querySelectorAll('.cell');
    if (cells[selected].classList.contains('fixed')) return;
    
    if (num !== 0 && num !== solution[selected]) {
        mistakes++;
        mistakesElement.innerText = `${mistakes}/3`;
        cells[selected].innerText = num;
        cells[selected].classList.add('incorrect');
        if (mistakes >= 3) {
            messageElement.innerText = "Game Over! 🌸 Try New Game.";
            clearInterval(timer);
        }
    } else {
        board[selected] = num;
        cells[selected].innerText = num === 0 ? "" : num;
        cells[selected].classList.remove('incorrect');
        if (num !== 0) cells[selected].classList.add('fixed');
        messageElement.innerText = "";
    }
}

function startTimer() {
    timer = setInterval(() => {
        seconds++;
        const m = Math.floor(seconds/60).toString().padStart(2,'0');
        const s = (seconds%60).toString().padStart(2,'0');
        timerElement.innerText = `${m}:${s}`;
    }, 1000);
}

function verifyWin() {
    const win = board.every((v, i) => v === solution[i]);
    messageElement.innerText = win ? "You won! 🎉" : "Not quite there yet! 🌸";
    if(win) clearInterval(timer);
}

window.onload = startNewGame;