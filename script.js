// --- Game Data ---
const PHRASES = [
    "The quick brown fox jumps over the lazy dog.",
    "Programming is like solving a puzzle, one line at a time.",
    "Hello world is where every great coding adventure begins.",
    "JavaScript is the language of the web, running in every browser.",
    "Never stop learning new programming concepts."
];

// --- DOM Elements ---
// We now reference two elements for the target text
const phraseSourceElement = document.getElementById('phrase-source'); // New element to hold the raw text
const targetDisplayElement = document.getElementById('target-display'); // New element to display the highlighted text
const inputArea = document.getElementById('input-area');
const startButton = document.getElementById('start-button');
const resetButton = document.getElementById('reset-button');
const resultsElement = document.getElementById('results');

// --- Game State Variables ---
let startTime;
let targetPhrase = '';
let isGameActive = false;

// --- Functions ---

// 1. Initialize and start the game
function startGame() {
    // 1. Reset state
    isGameActive = true;
    inputArea.value = '';
    resultsElement.innerHTML = '';
    inputArea.disabled = false;
    startButton.style.display = 'none';
    resetButton.style.display = 'inline-block';

    // 2. Select and display a random phrase
    const randomIndex = Math.floor(Math.random() * PHRASES.length);
    targetPhrase = PHRASES[randomIndex];
    
    // Set the phrase and render the initial un-typed text
    phraseSourceElement.textContent = targetPhrase;
    targetDisplayElement.innerHTML = colorText(targetPhrase, ''); // Renders text in default color
    
    // 3. Focus and start typing
    inputArea.focus();
    startTime = new Date().getTime(); // Record start time
}

// 2. Main logic executed on every keypress
function checkTyping() {
    if (!isGameActive) return;

    const typedText = inputArea.value;

    // *** MAJOR CHANGE: Update the display with color coding ***
    targetDisplayElement.innerHTML = colorText(targetPhrase, typedText);

    // Check if the user has completed the phrase
    if (typedText.length >= targetPhrase.length) {
        endGame();
    }
}

// *** NEW CORE FUNCTION: Handles the color-coding of the text ***
function colorText(target, typed) {
    let coloredHTML = '';
    let correctCharacters = 0;

    for (let i = 0; i < target.length; i++) {
        const targetChar = target[i];
        const typedChar = typed[i];

        if (i < typed.length) {
            // Character has been typed
            if (targetChar === typedChar) {
                // Correctly typed: use a green color
                coloredHTML += `<span class="correct">${targetChar}</span>`;
                correctCharacters++;
            } else {
                // Incorrectly typed: use a red color
                coloredHTML += `<span class="incorrect">${targetChar}</span>`;
            }
        } else {
            // Character has not been reached yet: use the default color
            coloredHTML += `<span class="untyped">${targetChar}</span>`;
        }
    }
    return coloredHTML;
}
// *** END NEW CORE FUNCTION ***


// 3. Calculate and display the results
function endGame() {
    isGameActive = false;
    inputArea.disabled = true;

    const endTime = new Date().getTime(); // Record end time
    const timeTakenSeconds = (endTime - startTime) / 1000;
    const typedText = inputArea.value;

    // --- ACCURACY CALCULATION ---
    let correctCharacters = 0;
    for (let i = 0; i < targetPhrase.length; i++) {
        if (targetPhrase[i] === typedText[i]) {
            correctCharacters++;
        }
    }
    // We check against the length of the TARGET phrase to get true accuracy
    const accuracy = ((correctCharacters / targetPhrase.length) * 100).toFixed(1);

    // --- WPM CALCULATION (Words Per Minute) ---
    const wordsTyped = typedText.length / 5;
    const wpm = Math.round((wordsTyped / timeTakenSeconds) * 60);

    // 4. Display Results
    resultsElement.innerHTML = `
        <h2>Results:</h2>
        <p>Time Taken: <strong>${timeTakenSeconds.toFixed(2)} seconds</strong></p>
        <p>Accuracy: <strong>${accuracy}%</strong></p>
        <p>WPM (Words Per Minute): <strong>${wpm}</strong></p>
    `;
}

// 4. Reset function for the button
function resetGame() {
    isGameActive = false;
    targetDisplayElement.textContent = 'Click \'Start Game\' to load a phrase.';
    inputArea.value = '';
    inputArea.disabled = true;
    resultsElement.innerHTML = '';
    startButton.style.display = 'inline-block';
    resetButton.style.display = 'none';
}


// --- Event Listeners ---
startButton.addEventListener('click', startGame);
resetButton.addEventListener('click', resetGame);
// Key change: 'input' event now calls checkTyping, which handles coloring
inputArea.addEventListener('input', checkTyping); 

// Initialize on page load
resetGame();