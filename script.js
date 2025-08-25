document.addEventListener("DOMContentLoaded", function () {
  const gameBoard = document.getElementById("gameBoard");
  const timerDisplay = document.getElementById("timer");
  const movesDisplay = document.getElementById("moves");
  const startBtn = document.getElementById("startBtn");
  const submitBtn = document.getElementById("submitBtn");
  const restartBtn = document.getElementById("restartBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const gameOverScreen = document.getElementById("gameOver");
  const overlay = document.getElementById("overlay");
  const finalScoreDisplay = document.getElementById("finalScore");
  const starsContainer = document.getElementById("stars");
  const ratingText = document.getElementById("ratingText");

  let cards = [];
  let flippedCards = [];
  let matchedPairs = 0;
  let moves = 0;
  let timer;
  let timeLeft = 300;
  let gameStarted = false;
  let gameEnded = false;

  const symbols = ["🎵", "🎨", "🚀", "🌟", "🎯", "🏆", "💡", "🎮"];

  function initializeGame() {
    let gameCards = [];
    symbols.forEach((symbol) => {
      gameCards.push({ symbol, matched: false });
      gameCards.push({ symbol, matched: false });
    });

    // Shuffle
    cards = gameCards.sort(() => Math.random() - 0.5);

    // Build board
    gameBoard.innerHTML = "";
    cards.forEach((card, index) => {
      const cardElement = document.createElement("div");
      cardElement.className = "card";
      cardElement.innerHTML = `
        <div class="card-inner">
          <div class="card-front">${card.symbol}</div>
          <div class="card-back">?</div>
        </div>
      `;
      cardElement.addEventListener("click", () => flipCard(index));
      gameBoard.appendChild(cardElement);
    });

    // Reset game state
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    timeLeft = 300;
    gameEnded = false;
    movesDisplay.textContent = "0";
    updateTimerDisplay();

    // Show/hide buttons
    startBtn.classList.add("hidden");
    submitBtn.classList.remove("hidden");
    restartBtn.classList.remove("hidden");
  }

  function flipCard(index) {
    if (!gameStarted || gameEnded) return;
    if (flippedCards.includes(index) || cards[index].matched) return;
    if (flippedCards.length === 2) return;

    const cardElement = gameBoard.children[index];
    cardElement.classList.add("flipped");
    flippedCards.push(index);

    if (flippedCards.length === 2) {
      moves++;
      movesDisplay.textContent = moves;

      const [firstIndex, secondIndex] = flippedCards;

      if (cards[firstIndex].symbol === cards[secondIndex].symbol) {
        // Match found
        cards[firstIndex].matched = true;
        cards[secondIndex].matched = true;
        matchedPairs++;

        setTimeout(() => {
          flippedCards = [];

          if (matchedPairs === symbols.length) {
            endGame(true);
          }
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          gameBoard.children[firstIndex].classList.remove("flipped");
          gameBoard.children[secondIndex].classList.remove("flipped");
          flippedCards = [];
        }, 1000);
      }
    }
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      timeLeft--;
      updateTimerDisplay();

      if (timeLeft <= 0) {
        clearInterval(timer);
        endGame(false);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }

  function endGame(isCompleted) {
    gameEnded = true;
    clearInterval(timer);

    const finalScore = calculateScore();
    finalScoreDisplay.textContent = `Score: ${finalScore}`;

    const stars = calculateStars();
    updateStars(stars);

    overlay.classList.remove("hidden");
    gameOverScreen.classList.remove("hidden");
  }

  function calculateScore() {
    const baseScore = matchedPairs * 100;
    const timeBonus = Math.floor(timeLeft / 10) * 5;
    const moveBonus = Math.max(0, (symbols.length * 2 - moves) * 10);
    return baseScore + timeBonus + moveBonus;
  }

  function calculateStars() {
    const minimumMoves = symbols.length; 

  
    if (moves === 0) {
      return 0;
    }

    if (moves <= minimumMoves) {
      return 5;
    } else if (moves <= minimumMoves + 2) {
      return 4;
    } else if (moves <= minimumMoves + 4) {
      return 3;
    } else if (moves <= minimumMoves + 6) {
      return 2;
    } else {
      return 1;
    }
  }

  function updateStars(count) {
    const starElements = starsContainer.querySelectorAll(".star");
    starElements.forEach((star, index) => {
      if (index < count) {
        star.classList.add("filled");
      } else {
        star.classList.remove("filled");
      }
    });

    
    const ratings = {
      5: "Perfect! You're a memory master!",
      4: "Excellent performance!",
      3: "Great job!",
      2: "Good effort!",
      1: "Keep practicing!",
      0: "Better luck next time!",
    };

    ratingText.textContent = ratings[count] || "Good game!";
  }

  function resetGame() {
    clearInterval(timer);
    gameStarted = false;
    gameEnded = false;
    startBtn.classList.remove("hidden");
    submitBtn.classList.add("hidden");
    restartBtn.classList.add("hidden");
    overlay.classList.add("hidden");
    gameOverScreen.classList.add("hidden");

    // Reset
    document.querySelectorAll(".card").forEach((card) => {
      card.classList.remove("flipped");
    });
  }

  // --- Event listeners ---
  startBtn.addEventListener("click", () => {
    gameStarted = false; 
    initializeGame();

    gameBoard.querySelectorAll(".card").forEach((card) => {
      card.classList.add("flipped");
    });

    
    setTimeout(() => {
      gameBoard.querySelectorAll(".card").forEach((card) => {
        card.classList.remove("flipped");
      });
      gameStarted = true; 
      startTimer();       
    }, 3000);
  });

  submitBtn.addEventListener("click", () => {
    endGame(true);
  });

  restartBtn.addEventListener("click", resetGame);

  playAgainBtn.addEventListener("click", () => {
    resetGame();
  });

  updateTimerDisplay();
});
