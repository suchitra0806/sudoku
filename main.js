const gridElement = document.getElementById('grid');
const timerElement = document.getElementById('timer');
const mistakesElement = document.getElementById('mistakes');
const messageElement = document.getElementById('message');

let board = [];
let solution = [];
let selected = null;
let mistakes = 0;
let seconds = 0;
let timer;

async function startNewGame() {
    messageElement.innerText = "Magical things are loading... ✨";
    gridElement.style.opacity = "0.4";

    try {
        const response = await fetch('https://sudoku-api.vercel.app/api/dosuku');
        const data = await response.json();
        const game = data.newboard.grids[0];

        board = game.value.flat();
        solution = game.solution.flat();
        
        mistakes = 0; 
        seconds = 0;
        selected = null;
        mistakesElement.innerText = "0/3";
        messageElement.innerText = `Mode: ${game.difficulty} 🎀`;
        gridElement.style.opacity = "1";

        clearInterval(timer);
        startTimer();
        render();
    } catch (err) {
        messageElement.innerText = "API is sleepy. Try again! 🌸";
        gridElement.style.opacity = "1";
    }
}

function render() {
    gridElement.innerHTML = "";
    board.forEach((val, i) => {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.id = `cell-${i}`; // ID for arrow key navigation
        if (val !== 0) {
            cell.innerText = val;
            cell.classList.add('fixed');
        } else {
            cell.onclick = () => selectCell(i);
        }
        gridElement.appendChild(cell);
    });
}

function selectCell(index) {
    document.querySelectorAll('.cell').forEach(c => c.classList.remove('selected'));
    const target = document.getElementById(`cell-${index}`);
    if (target) {
        target.classList.add('selected');
        selected = index;
    }
}

// --- NEW KEYBOARD LOGIC ---
document.addEventListener('keydown', (e) => {
    if (selected === null) return;

    // Number Keys (1-9)
    if (e.key >= '1' && e.key <= '9') {
        handleInput(parseInt(e.key));
    }
    // Erase Keys (Backspace, Delete, or 0)
    else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        handleInput(0);
    }
    // Arrow Key Navigation
    else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault(); // Prevent page scrolling
        let row = Math.floor(selected / 9);
        let col = selected % 9;

        if (e.key === 'ArrowUp' && row > 0) row--;
        if (e.key === 'ArrowDown' && row < 8) row++;
        if (e.key === 'ArrowLeft' && col > 0) col--;
        if (e.key === 'ArrowRight' && col < 8) col++;

        selectCell(row * 9 + col);
    }
});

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
            messageElement.innerText = "Oh no! Game Over 🌸";
            clearInterval(timer);
        }
    } else {
        board[selected] = num;
        cells[selected].innerText = num === 0 ? "" : num;
        cells[selected].classList.remove('incorrect');
        if (num !== 0) cells[selected].classList.add('fixed');
    }
}

function getHint() {
    if (selected === null || board[selected] !== 0) {
        messageElement.innerText = "Pick an empty spot first! 💡";
        return;
    }
    handleInput(solution[selected]);
    messageElement.innerText = "A little magic for you! ✨";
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
    if (win) {
        messageElement.innerText = "YAY! You're amazing! 💖";
        clearInterval(timer);
    } else {
        messageElement.innerText = "Almost! Keep going! 🌸";
    }
}

window.onload = startNewGame;