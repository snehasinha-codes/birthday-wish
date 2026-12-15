document.getElementById("startMission").addEventListener("click", () => {
    music.volume = 1;

    music.play().catch(error => {
        console.log("Music playback failed:", error);
    });
});


const questions = document.querySelectorAll(".question");
const questionContainer = document.getElementById("questionContainer");
const questionResult = document.getElementById("questionResult");
const resultHeading = document.getElementById("resultHeading");
const resultMessage = document.getElementById("resultMessage");

let currentQuestion = 0;
let allYes = true;

// Initially show only the first question
questions.forEach((question, index) => {
    question.style.display = index === 0 ? "block" : "none";
});

// Handle YES and NO clicks
document.querySelectorAll(".answer-buttons button").forEach(button => {

    button.addEventListener("click", () => {

        // If he answers NO, remember it
        if (button.dataset.answer === "no") {
            allYes = false;
        }

        // Hide the current question
        questions[currentQuestion].style.display = "none";

        // Move to the next question
        currentQuestion++;

        // If questions remain, show the next one
        if (currentQuestion < questions.length) {
            questions[currentQuestion].style.display = "block";
        }

        // Otherwise, show the final result
        else {
            questionContainer.style.display = "none";
            questionResult.classList.remove("hidden");

            if (allYes) {
                resultHeading.textContent = "AHA! FOUND YOU!";
                resultMessage.textContent =
                    "The suspect has confessed to all charges. 😂";
            } else {
                resultHeading.textContent = "LIAR! LIAR!";
                resultMessage.textContent =
                    "We know exactly who you are. Stop pretending, birthday boy! 🤨";
            }
        }

    });

});


// =====================================
// SCREEN NAVIGATION
// =====================================

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {

    // Hide all screens
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    // Show the requested screen
    document.getElementById(screenId).classList.add("active");

}


// STOP 1 → STOP 2

document.getElementById("startMission").addEventListener("click", () => {

    showScreen("stop2");

});


// STOP 2 → STOP 3

document.getElementById("continueToWish").addEventListener("click", () => {

    showScreen("stop3");

});


// STOP 3 → STOP 4

document.getElementById("continueToKiss").addEventListener("click", () => {

    showScreen("stop4");

});


// BACKGROUND MUSIC

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

// Start music when mission is accepted
document.getElementById("startMission").addEventListener("click", () => {

    music.volume = 0.008;

    music.play()
        .then(() => {
            console.log("Music is playing!");
        })
        .catch(error => {
            console.log("Music error:", error);
        });

});

// Mute / Unmute
musicToggle.addEventListener("click", () => {

    music.muted = !music.muted;

    musicToggle.textContent = music.muted
        ? "🔇 Muted"
        : "🔊 Music";

});


/* =====================================
   KISS STATION - JIGSAW PUZZLE
===================================== */

const puzzleBoard = document.getElementById("puzzleBoard");
const puzzleStatus = document.getElementById("puzzleStatus");
const puzzleReward = document.getElementById("puzzleReward");

const puzzleImage = "assets/images/lips.jpeg";

const totalPieces = 9;

let draggedPiece = null;


// CREATE THE 9 PUZZLE PIECES

function createPuzzle() {

    const pieces = [];

    for (let i = 0; i < totalPieces; i++) {

        const piece = document.createElement("div");

        piece.classList.add("puzzle-piece");

        // Remember the correct position of this piece
        piece.dataset.correctIndex = i;

        // Divide the image into a 3 x 3 grid
        const row = Math.floor(i / 3);
        const column = i % 3;

        piece.style.backgroundImage = `url("${puzzleImage}")`;

        piece.style.backgroundSize = "300% 300%";

        piece.style.backgroundPosition =
            `${column * 50}% ${row * 50}%`;

        pieces.push(piece);

    }


    // SHUFFLE THE PIECES

    for (let i = pieces.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];

    }


    // Make sure the puzzle doesn't start solved
    if (pieces.every((piece, index) =>
        Number(piece.dataset.correctIndex) === index
    )) {
        [pieces[0], pieces[1]] = [pieces[1], pieces[0]];
    }


    // ADD PIECES TO THE BOARD

    pieces.forEach(piece => {
        puzzleBoard.appendChild(piece);
    });

}


// CHECK HOW MANY PIECES ARE CORRECT

function checkPuzzle() {

    const pieces = [...puzzleBoard.children];

    let correctPieces = 0;

    pieces.forEach((piece, index) => {

        if (Number(piece.dataset.correctIndex) === index) {
            correctPieces++;
        }

    });

    puzzleStatus.textContent =
        `Pieces placed correctly: ${correctPieces} / ${totalPieces}`;


    // IF ALL PIECES ARE CORRECT

    if (correctPieces === totalPieces) {

        puzzleStatus.textContent = "PUZZLE COMPLETED! 🎉";

        puzzleReward.classList.remove("hidden");

    }

}


// START DRAGGING A PIECE

puzzleBoard.addEventListener("pointerdown", (event) => {

    const piece = event.target.closest(".puzzle-piece");

    if (!piece || !puzzleBoard.contains(piece)) return;

    draggedPiece = piece;

    draggedPiece.classList.add("dragging");

    event.preventDefault();

});


// DROP THE PIECE ON ANOTHER PIECE

document.addEventListener("pointerup", (event) => {

    if (!draggedPiece) return;

    const targetPiece = document.elementFromPoint(
        event.clientX,
        event.clientY
    )?.closest(".puzzle-piece");

    draggedPiece.classList.remove("dragging");


    // Swap the two pieces
    if (
        targetPiece &&
        targetPiece !== draggedPiece &&
        puzzleBoard.contains(targetPiece)
    ) {

        const draggedOrder = [...puzzleBoard.children]
            .indexOf(draggedPiece);

        const targetOrder = [...puzzleBoard.children]
            .indexOf(targetPiece);

        const draggedPlaceholder = document.createElement("div");
        const targetPlaceholder = document.createElement("div");

        puzzleBoard.replaceChild(draggedPlaceholder, draggedPiece);
        puzzleBoard.replaceChild(targetPlaceholder, targetPiece);

        puzzleBoard.replaceChild(targetPiece, draggedPlaceholder);
        puzzleBoard.replaceChild(draggedPiece, targetPlaceholder);

    }

    draggedPiece = null;

    checkPuzzle();

});


createPuzzle();

checkPuzzle();

const redeemButton = document.getElementById("redeemKisses");

redeemButton.addEventListener("click", () => {

    const phoneNumber = "918115149049";

    const message = "I have successfully completed the Kiss Station challenge. Where are my kisses?";

    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});
