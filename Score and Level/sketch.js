let letter = ""
let number = ""
let x, y;
let score = 0
let target = 30;
let letterScore = 0;
let numberScore = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER,CENTER);
  newLetter();
  newNumber();
}

function draw() {
  background(225, 172, 199);

  fill(255);
  textSize(50);
  textAlign(CENTER, CENTER);
  text("Typing Rush", width / 2, height / 2);


  // score board
  push();
  noStroke();
  rectMode(CENTER);
  textAlign(CENTER, CENTER);

  // Pink borders
  fill(247, 206, 223);
  rect(width / 2 - 100, 55, 185, 90, 20);
  rect(width / 2 + 100, 55, 185, 90, 20);

  // White backgrounds
  fill(255, 247, 251);
  rect(width / 2 - 100, 55, 175, 80, 18);
  rect(width / 2 + 100, 55, 175, 80, 18);

  // Labels
  fill(171, 110, 145);
  textSize(14);
  text("LETTERS", width / 2 - 100, 33);
  text("NUMBERS", width / 2 + 100, 33);

  // Scores
  fill(144, 68, 111);
  textSize(32);
  text(letterScore, width / 2 - 100, 65);
  text(numberScore, width / 2 + 100, 65);

  pop();


  // target

  push();
  noStroke();
  rectMode(CENTER);

  fill(255, 247, 251);
  rect(width / 2, 145, 190, 50, 15);

  fill(144, 68, 111);
  textAlign(CENTER, CENTER);
  textSize(19);
  text("TOTAL: " + score + " / " + target, width / 2, 145);

  pop();


  // timer

  let timeLeft = max(0, 60 - floor(millis() / 1000));

  push();
  noStroke();
  rectMode(CENTER);

  fill(255, 247, 251);
  rect(width / 2, 210, 190, 50, 15);

  fill(144, 68, 111);
  textAlign(CENTER, CENTER);
  textSize(19);
  text("TIME4: " + timeLeft + "s", width / 2, 210);

  pop();


  fill ('lightblue');
  circle (x, y, 60);
  fill(0);
  textSize(32);
  text(letter, x, y);
  
  fill(random(200,400, 200))
  circle(z, w, 60)
  fill(0)
  textSize(32)
  text(number, z, w)


  // winning screen
  if (score >= target) {
    push();
    noStroke();
    rectMode(CENTER);

    fill(255, 247, 251);
    rect(width / 2, height / 2, 340, 150, 25);

    fill(144, 68, 111);
    textAlign(CENTER, CENTER);
    textSize(38);
    text("YOU WIN!", width / 2, height / 2);

    pop();
    playWinSound();
    noLoop();
  }

  // game over screen
  if (timeLeft === 0 && score < target) {
    push();
    noStroke();
    rectMode(CENTER);

    fill(255, 247, 251);
    rect(width / 2, height / 2, 340, 150, 25);

    fill(144, 68, 111);
    textAlign(CENTER, CENTER);
    textSize(36);
    text("TIME'S UP!", width / 2, height / 2);

    pop();
    playLoseSound();
    noLoop();
  }
}

function keyPressed() {
  if (score >= target || millis() >= 60000) return;

  if (key.toUpperCase() === letter) {
    letterScore++;
    score++;
    playPop();
    newLetter();
  }

  if (key.toUpperCase() === number) {
    numberScore++;
    score++;
    playPop();
    newNumber();
  }
}

function newLetter() {
  let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  letter = random(alphabet.split(""));
  x = random (width / 3);
  y = random(height);
}

function newNumber() {
  let numbers = "0123456789";
  number = random(numbers.split(""));
  z = random(width / 3 * 2);
  w = random(height);
}

// sound effect
function playPop() {
  let sound = new p5.Oscillator("sine");
  sound.freq(600);
  sound.amp(0);
  sound.start();
  sound.amp(0.2, 0.01);
  sound.freq(200, 0.1);
  sound.amp(0, 0.12);
  sound.stop(0.15);
}

// sound effect win

function playWinSound() {
  let sound = new p5.Oscillator("sine");
  sound.freq(440);
  sound.amp(0);
  sound.start();
  sound.amp(0.2, 0.02);
  sound.freq(880, 0.3);
  sound.amp(0, 0.5);
  sound.stop(0.55);
}

// sound effect lose
function playLoseSound() {
  let sound = new p5.Oscillator("triangle");
  sound.freq(350);
  sound.amp(0);
  sound.start();
  sound.amp(0.15, 0.02);
  sound.freq(120, 0.4);
  sound.amp(0, 0.5);
  sound.stop(0.55);
}