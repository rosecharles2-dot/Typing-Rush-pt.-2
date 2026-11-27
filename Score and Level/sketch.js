let letter = ""
let number = ""
let x, y;
let score = 0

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

  fill(255);
  text ("Score: " + score, width / 2, 50);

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
}

function keyPressed() {
  if (key.toUpperCase() === letter) {
    score++;
    newLetter();
  }
  if (key.toUpperCase() === number) {
    score++;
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
