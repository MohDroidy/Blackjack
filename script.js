const playerCardsContainer = document.getElementById("player cards");
const DealerCardsContainer = document.getElementById("dealer cards");
const PlayerScoreText = document.getElementById("player score");
const DealerScoreText = document.getElementById("dealer score");
const endGameText = document.getElementById("End game text");
const HitButton = document.getElementById('Hit');
const PasButton = document.getElementById('Pas');
const StartButton = document.getElementById('Start');
const RestartButton = document.getElementById('Restart');

[HitButton, PasButton, RestartButton, DealerScoreText].forEach(element => element.style.display = "none");

let drawnCard = 0;
let PlayerScore = 0;
let DealerScore = 0;
let playerArray = [];
let dealerArray = [];
let firstDealerCardPath = "";
let playerTurn = true;
let dealerTurn = false;

const cardsDeck = {
  1: { name: 'ace_of_spades', value: 1 },
  2: { name: '2_of_spades', value: 2 },
  3: { name: '3_of_spades', value: 3 },
  4: { name: '4_of_spades', value: 4 },
  5: { name: '5_of_spades', value: 5 },
  6: { name: '6_of_spades', value: 6 },
  7: { name: '7_of_spades', value: 7 },
  8: { name: '8_of_spades', value: 8 },
  9: { name: '9_of_spades', value: 9 },
  10: { name: '10_of_spades', value: 10 },
  11: { name: 'jack_of_spades', value: 10 },
  12: { name: 'queen_of_spades', value: 10 },
  13: { name: 'king_of_spades', value: 10 },

  14: { name: 'ace_of_clubs', value: 1 },
  15: { name: '2_of_clubs', value: 2 },
  16: { name: '3_of_clubs', value: 3 },
  17: { name: '4_of_clubs', value: 4 },
  18: { name: '5_of_clubs', value: 5 },
  19: { name: '6_of_clubs', value: 6 },
  20: { name: '7_of_clubs', value: 7 },
  21: { name: '8_of_clubs', value: 8 },
  22: { name: '9_of_clubs', value: 9 },
  23: { name: '10_of_clubs', value: 10 },
  24: { name: 'jack_of_clubs', value: 10 },
  25: { name: 'queen_of_clubs', value: 10 },
  26: { name: 'king_of_clubs', value: 10 },

  27: { name: 'ace_of_hearts', value: 1 },
  28: { name: '2_of_hearts', value: 2 },
  29: { name: '3_of_hearts', value: 3 },
  30: { name: '4_of_hearts', value: 4 },
  31: { name: '5_of_hearts', value: 5 },
  32: { name: '6_of_hearts', value: 6 },
  33: { name: '7_of_hearts', value: 7 },
  34: { name: '8_of_hearts', value: 8 },
  35: { name: '9_of_hearts', value: 9 },
  36: { name: '10_of_hearts', value: 10 },
  37: { name: 'jack_of_hearts', value: 10 },
  38: { name: 'queen_of_hearts', value: 10 },
  39: { name: 'king_of_hearts', value: 10 },

  40: { name: 'ace_of_diamonds', value: 1 },
  41: { name: '2_of_diamonds', value: 2 },
  42: { name: '3_of_diamonds', value: 3 },
  43: { name: '4_of_diamonds', value: 4 },
  44: { name: '5_of_diamonds', value: 5 },
  45: { name: '6_of_diamonds', value: 6 },
  46: { name: '7_of_diamonds', value: 7 },
  47: { name: '8_of_diamonds', value: 8 },
  48: { name: '9_of_diamonds', value: 9 },
  49: { name: '10_of_diamonds', value: 10 },
  50: { name: 'jack_of_diamonds', value: 10 },
  51: { name: 'queen_of_diamonds', value: 10 },
  52: { name: 'king_of_diamonds', value: 10 },
};

function startGame() {

  drawCard();
  drawCard();
  hideDealerFirstCard();
  drawCard("Player");
  drawCard("Player");

  StartButton.style.display = "none";
  [HitButton, PasButton].forEach(element => element.style.display = "inline-block");
}

function restartGame() { location.reload(); }

function drawCard(Player) {

  do { drawnCard = Math.floor(Math.random() * 52) + 1; }
  while (!cardsDeck[drawnCard]);

  console.log("Last drawn card:", drawnCard, "-", cardsDeck[drawnCard].name);

  if (Player) {
    displayCards(playerCardsContainer);

    PlayerScore = calculateScore(playerArray);
    PlayerScoreText.innerHTML = PlayerScore;

    delete cardsDeck[drawnCard];

    console.log("Dealer array", dealerArray);
    console.log("Player array", playerArray);
    console.log("Cards Deck", cardsDeck);

    return;
  }

  displayCards(DealerCardsContainer);

  DealerScore = calculateScore(dealerArray);
  DealerScoreText.innerHTML = DealerScore;

  delete cardsDeck[drawnCard];

  console.log("Dealer array", dealerArray);
  console.log("Player array", playerArray);
  console.log("Cards Deck", cardsDeck);

  CheckDealerScoreBeforePlay();
}

function displayCards(container) {

  const cardImage = document.createElement("img");

  container.appendChild(cardImage);
  cardImage.src = "Playing Cards/" + cardsDeck[drawnCard].name + ".png";
}

function hideDealerFirstCard() {
  firstDealerCardPath = DealerCardsContainer.children[0].src;
  DealerCardsContainer.children[0].src = "Playing Cards/back_side_card.png";
}

function calculateScore(cardArray) {
  cardArray.push(cardsDeck[drawnCard].value);
  let Score = cardArray.reduce((total, num) => total + num, 0);

  if (cardArray.includes(1) && Score + 10 <= 21) {
    Score += 10;
  }

  return Score;
}

function CheckDealerScoreBeforePlay() {
  if (dealerTurn) {

    if (DealerScore < 16 || (DealerScore === 16 && PlayerScore !== 16)) {
      drawCard();
    }

    if (DealerScore > 16 || (DealerScore === 16 && PlayerScore === 16)) {
      CheckTheWinner();

      dealerTurn = false;
    }
  }
}

function CheckTheWinner() {

  if (playerTurn) {

    if (PlayerScore === 21 && DealerScore !== 21) {
      endGame("Gefeliciteerd! Je hebt gewonnen!");
    }

    if (PlayerScore > 21) {
      endGame("Helaas! Je hebt verloren");
    }

    if (DealerScore === 21 && PlayerScore !== 21) {
      endGame("Helaas! Je hebt verloren");
    }

    if (PlayerScore === 21 && DealerScore === 21) {
      endGame("Gelijkspel!");
    }
  }

  if (dealerTurn) {

    if (DealerScore > 21 || DealerScore < 21 && DealerScore < PlayerScore) {
      endGame("Gefeliciteerd! Je hebt gewonnen!");
    }

    if (DealerScore <= 21 && DealerScore > PlayerScore) {
      endGame("Helaas! Je hebt verloren");
    }

    if (DealerScore === PlayerScore) {
      endGame("Gelijkspel!");
    }
  }
}

function endGame(message) {
  endGameText.textContent = message;

  [HitButton, PasButton, RestartButton, DealerScoreText].forEach(element => element.style.display = "none");
  [RestartButton, DealerScoreText].forEach(element => element.style.display = "block");

  DealerCardsContainer.children[0].src = firstDealerCardPath;
}

StartButton.addEventListener("click", () => {
  startGame();
  CheckTheWinner();
});

HitButton.addEventListener("click", () => {
  drawCard("Player");
  CheckTheWinner();
});

PasButton.addEventListener("click", () => {
  dealerTurn = true; playerTurn = false;
  CheckDealerScoreBeforePlay();
});

RestartButton.addEventListener("click", restartGame);
