
'use strict';

// Getting HTML elements
const numberbox = document.getElementById("numberbox");
const slider = document.getElementById("slider");
const progressBar = document.getElementById("progress-bar");
const playButton = document.getElementById("play-button");
const pauseButton = document.getElementById("pause-button");

const chessBoard = document.getElementById("n-queen-board");
const arrangement = document.getElementById("queen-arrangement");

const queen = "♛";

// Variables
let n;
let speed = 410;
let isRunning = false;
let isPaused = false;

// Number of solutions for N = 1 to 8
const solutionCounts = [0, 1, 0, 0, 2, 10, 4, 40, 92];

// Update speed slider
function updateSpeed(value) {
    speed = 5 + (100 - Number(value)) * 0.45;
}

updateSpeed(slider.value);

slider.oninput = function () {
    progressBar.style.width = this.value + "%";
    updateSpeed(this.value);
};

// Delay function
function delay() {
    return new Promise(resolve => setTimeout(resolve, Math.max(5, speed)));
}

// Pause and resume
if (pauseButton) {
    pauseButton.onclick = function () {
        isPaused = !isPaused;
        pauseButton.textContent = isPaused ? "Resume" : "Pause";
    };
}

async function wait() {
    while (isPaused) {
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    await delay();
}

// Create chess board
function createBoard(title, size) {

    const div = document.createElement("div");
    div.style.display = "inline-block";
    div.style.padding = "10px";
    div.style.margin = "10px";
    div.style.backgroundColor = "#ffffff";
    div.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
    div.style.borderRadius = "5px";
    div.style.verticalAlign = "top";

    const header = document.createElement("h3");
    header.textContent = title;
    header.style.textAlign = "center";
    header.style.color = "black";

    const table = document.createElement("table");
    table.style.borderCollapse = "collapse";
    table.style.margin = "auto";

    const cells = [];

    for (let i = 0; i < size; i++) {

        const row = table.insertRow();
        const currentRow = [];

        for (let j = 0; j < size; j++) {

            const cell = row.insertCell();

            cell.textContent = "-";
            cell.style.width = "25px";
            cell.style.height = "25px";
            cell.style.textAlign = "center";
            cell.style.fontSize = "20px";
            cell.style.fontWeight = "bold";
            cell.style.border = "1px solid #373f51";

            cell.style.backgroundColor =
                (i + j) % 2 === 0 ? "#FCCD90" : "#FF9F1C";

            currentRow.push(cell);
        }

        cells.push(currentRow);
    }

    div.appendChild(header);
    div.appendChild(table);
    chessBoard.appendChild(div);

    return cells;
}

// Display queen positions
function updateBoard(cells, positions, attempt) {

    for (let i = 0; i < n; i++) {

        for (let j = 0; j < n; j++) {

            cells[i][j].textContent =
                positions[i] === j ? queen : "-";

            cells[i][j].style.backgroundColor =
                attempt && attempt.row === i && attempt.col === j
                    ? (attempt.safe ? "#80ed99" : "#ff6b6b")
                    : (i + j) % 2 === 0 ? "#FCCD90" : "#FF9F1C";
        }
    }
}

// Check whether queen placement is safe
function isSafe(positions, row, col) {

    for (let i = 0; i < row; i++) {

        // Same column
        if (positions[i] === col) {
            return false;
        }

        // Diagonal checking
        if (Math.abs(positions[i] - col) === row - i) {
            return false;
        }
    }

    return true;
}

// Main N-Queen algorithm
async function solveNQueen(
    row,
    positions,
    solutionNumber,
    totalSolutions
) {

    if (row === n) {

        // A complete solution is found
        solutionNumber.count++;

        const solutionCells = createBoard(
            `Solution ${solutionNumber.count}`,
            n
        );

        const displayedPositions = new Array(n).fill(-1);
        for (let solutionRow = 0; solutionRow < n; solutionRow++) {
            displayedPositions[solutionRow] = positions[solutionRow];
            updateBoard(solutionCells, displayedPositions, {
                row: solutionRow,
                col: positions[solutionRow],
                safe: true
            });
            status.textContent =
                `Solution ${solutionNumber.count}/${totalSolutions}: placing queen ${solutionRow + 1} of ${n}`;
            await wait();
        }

        return;
    }

    for (let col = 0; col < n; col++) {
        positions[row] = col;

        if (isSafe(positions, row, col)) {
            await solveNQueen(
                row + 1,
                positions,
                solutionNumber,
                totalSolutions
            );
        }

        positions[row] = -1;
    }
}

// Status element
const status = document.createElement("p");
status.style.textAlign = "center";
status.style.fontSize = "18px";
status.style.color = "#1684a5";

// Play button
playButton.onclick = async function () {

    // Prevent multiple executions
    if (isRunning) return;

    n = Number(numberbox.value);

    // Input validation
    if (!Number.isInteger(n) || n < 1 || n > 8) {

        alert("Please enter a number between 1 and 8.");
        numberbox.focus();
        return;
    }

    isRunning = true;
    isPaused = false;

    playButton.disabled = true;
    numberbox.disabled = true;

    if (pauseButton) {
        pauseButton.textContent = "Pause";
        pauseButton.disabled = false;
    }

    try {

        // Clear previous execution completely
        chessBoard.innerHTML = "";
        arrangement.innerHTML = "";

        // Display board information
        const info = document.createElement("p");

        info.className = "queen-info";

        info.textContent =
            `For ${n}x${n} board, ${solutionCounts[n]} arrangements are possible.`;

        info.style.textAlign = "center";
        info.style.fontSize = "22px";
        info.style.color = "#1684a5";

        arrangement.appendChild(info);

        // Add status
        status.textContent =
            `Solutions Found: 0/${solutionCounts[n]}`;

        arrangement.appendChild(status);

        // Initial queen positions
        const positions = new Array(n).fill(-1);

        // Track solutions
        const solutionNumber = { count: 0 };

        // Run algorithm
        await solveNQueen(
            0,
            positions,
            solutionNumber,
            solutionCounts[n]
        );

        // Final message
        status.textContent =
            `Completed! Total Solutions: ${solutionNumber.count}`;

    } catch (error) {

        console.error("N-Queen Error:", error);
        alert("Something went wrong. Please try again.");

    } finally {

        // IMPORTANT: Enable input for next execution
        isRunning = false;
        isPaused = false;

        numberbox.disabled = false;
        playButton.disabled = false;
        numberbox.focus();

        if (pauseButton) {
            pauseButton.textContent = "Pause";
            pauseButton.disabled = true;
        }
    }
};
