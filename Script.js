var images = [ //array with images 

    'Star1.PNG',
    'Star2.PNG',
    'Star3.PNG',
    'Star4.PNG',
    'Star5.PNG',
    'Star6.PNG',
    'Star7.PNG',
    'Star8.PNG'
];

//inital var
var firstCard = null; //pair 
var secondCard = null;
var canFlip = true; // to cheak if the card flip
var matches = 0; // counter for matches 
var moves = 0;
var seconds = 0;
var timerRunning = false;
var timerInterval;

function startGame() { // function that start the game 
    var gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = ''; //This clears all previous cards to start .

    var cardImages = images.concat(images); 
    cardImages.sort(() => Math.random() - 0.5); 

    
    for (var i = 0; i < cardImages.length; i++) {
        var card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-front"><img src= " Card.PNG " ></div>
            <div class="card-back"><img src="${cardImages[i]}"></div>
        `;
        card.dataset.image = cardImages[i];
        card.onclick = flipCard;
        gameBoard.appendChild(card);
    }

    firstCard = null;
    secondCard = null;
    canFlip = true;
    matches = 0;
    moves = 0;
    seconds = 0;
    timerRunning = false;
    updateStats();
    clearInterval(timerInterval);
}

function flipCard() {
    if (!canFlip) return;
    if (this.classList.contains('flipped')) return;
    if (this.classList.contains('matched')) return;

    if (!timerRunning) startTimer();

    this.classList.add('flipped');

    if (!firstCard) {
        firstCard = this;
    } else {
        secondCard = this;
        canFlip = false;
        moves++;
        updateStats();
        checkMatch();
    }
}

function checkMatch() {
    var match = firstCard.dataset.image === secondCard.dataset.image;

    if (match) {
        setTimeout(() => {
            firstCard.classList.add('matched');
            secondCard.classList.add('matched');
            matches++;
            updateStats();
            resetCards();
            if (matches === 8) endGame();
        }, 500);
    } else {
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            resetCards();
        }, 1000);
    }
}

function resetCards() {
    firstCard = null;
    secondCard = null;
    canFlip = true;
}

function startTimer() {
    timerRunning = true;
    timerInterval = setInterval(() => {
        seconds++;
        updateStats();
    }, 1000);
}

function updateStats() {
    document.getElementById('moves').textContent = moves;
    document.getElementById('matches').textContent = matches + '/8';
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;
    if (secs < 10) secs = '0' + secs;
    document.getElementById('time').textContent = mins + ':' + secs;
}

function endGame() {
    clearInterval(timerInterval);
    document.getElementById('finalMoves').textContent = moves;
    document.getElementById('finalTime').textContent = document.getElementById('time').textContent;
    document.getElementById('winModal').classList.add('show');
}

function newGame() {
    document.getElementById('winModal').classList.remove('show');
    clearInterval(timerInterval);
    startGame();
}

