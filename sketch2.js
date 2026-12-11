let faceSize = 250;
let eyeSize = 40;
let mouthWidth = 70;

function setup() {
  createCanvas(400, 400).parent("sketch");
}

function draw() {
  background(255, 220, 230);

  // 脸
  stroke(50);
  strokeWeight(2);
  fill(255, 220, 180);
  ellipse(200, 200, faceSize, faceSize);

  let eyeDistance = faceSize * 0.2;
  let eyeY = 200 - faceSize * 0.12;

  // 眼白
  fill(255);
  ellipse(200 - eyeDistance, eyeY, eyeSize, eyeSize);
  ellipse(200 + eyeDistance, eyeY, eyeSize, eyeSize);

  let pupilMove = constrain((mouseX - 200) / 40, -5, 5);

  noStroke();
  fill(30);
  ellipse(200 - eyeDistance + pupilMove, eyeY, 12, 12);
  ellipse(200 + eyeDistance + pupilMove, eyeY, 12, 12);

  let eyebrowMove = constrain(mouseY / 20, 0, 20);
  let eyebrowY = eyeY - eyeSize / 2 - 8 - eyebrowMove;

  stroke(50);
  strokeWeight(4);
  line(200 - eyeDistance - 20, eyebrowY,
       200 - eyeDistance + 20, eyebrowY);
  line(200 + eyeDistance - 20, eyebrowY,
       200 + eyeDistance + 20, eyebrowY);

  // 鼻子和嘴巴
  strokeWeight(2);
  line(200, 195, 200, 215);

  fill(180, 70, 80);
  ellipse(200, 200 + faceSize * 0.22, mouthWidth, 20);
}

function mousePressed() {
  // 在最小值和最大值之间随机
  faceSize = random(220, 290);
  eyeSize = random(30, 55);
  mouthWidth = random(40, 100);
}

// I wanted to make a simple face with circles and lines.
// Clicking changes the face size, eye size, and mouth width.
// The pupils move with mouseX, and mouseY moves the eyebrows.
// It looks a little silly sometimes, which I like.

// The bigger eyes make the face look more surprised.
// Moving the eyebrows also changes the expression quite a lot.
