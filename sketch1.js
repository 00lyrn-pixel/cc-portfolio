let glowWidth = 40;
let smokeSize = 0;

function setup() {
  createCanvas(400, 400).parent("sketch");
}

function draw() {
  background(120, 120, 120);

  // Dark ground
  noStroke();
  fill(35, 30, 30);
  rect(0, 260, 400, 140);

  // Volcano body 山体
  noStroke();
  fill(65, 25, 25);
  triangle(
    30, 350,   // 左下角
    200, 170,  // 山顶
    370, 350   // 右下角
  );

  // Crater
  fill(15, 15, 15);
  ellipse(200, 195, 75, 30);

  // Orange glow
  push();
  blendMode(ADD);
  noStroke();
  fill(255, 100, 0, 200);
  ellipse(200, 195, glowWidth, 18);
  pop();

  // Smoke
  noFill();
  stroke(230, 230, 230);
  strokeWeight(4);
  arc(200, 170, 25 + smokeSize, 35 + smokeSize, 0, PI);
  arc(210, 140, 35 + smokeSize, 45 + smokeSize, PI, TWO_PI);
  arc(198, 105, 45 + smokeSize, 55 + smokeSize, 0, PI);
}

function mousePressed() {
  smokeSize = smokeSize + 5;
  if (smokeSize > 30) {
    smokeSize = 0;
  }

  glowWidth = glowWidth + 10;
  if (glowWidth > 70) {
    glowWidth = 40;
  }
}
