let showSkirt = false; 

function setup() {
  createCanvas(400, 600).parent("sketch");
  noLoop();
}

function draw() {
  background('white');
  drawLegs(200, 400, 170, 56, 56);

  push();
  star();
  moustache();
  hair();
  mouth();
  pop();

  joyaPart(0, 0);
  if (showSkirt) drawSkirt(200, 400, 130, 32);
}

function star()
	{
	noStroke()
  //stroke(0);
  //strokeWeight(2);
  fill(255, 204, 0); 
  triangle(200, 20, 50, 250, 350, 250);
  triangle(40, 100, 350, 100, 200, 320);
	//eyes
	fill('black');
	triangle(195, 143, 160, 110, 160, 140);
	triangle(205, 143, 240, 110, 250, 135);
	//mouth
	//fill('black');
   //rect(185, 235, 30, 6);
	}
function mouth() {
  noStroke();
  fill('black');

  beginShape();
  vertex(185, 224-10);
  vertex(215, 224-10);
  vertex(215, 232-10);
  vertex(185, 232-10);
  endShape(CLOSE);
}
function hair() 
{
  //curly hair
  stroke(80);
  strokeWeight(4);
  noFill();

  // back row
  ellipse(130, 90, 30, 30);
  ellipse(160, 70, 30, 30);
  ellipse(200, 60, 30, 30);
  ellipse(240, 70, 30, 30);
  ellipse(270, 90, 30, 30);

  // front row
  ellipse(115, 115, 25, 25);
  ellipse(145, 100, 25, 25);
  ellipse(175, 90, 25, 25);
  ellipse(225, 90, 25, 25);
  ellipse(255, 100, 25, 25);
  ellipse(285, 115, 25, 25);

  // tiny curls on top
  ellipse(150, 55, 15, 15);
  ellipse(180, 45, 15, 15);
  ellipse(220, 45, 15, 15);
  ellipse(250, 55, 15, 15);
}

function moustache() 
{
  stroke(10);
  strokeWeight(4);
  fill(0);
  push();
  translate(0, -15); 
  beginShape();
  // left side zig-zag
  vertex(200, 200);
  vertex(170, 195);
  vertex(160, 215);
  vertex(135, 205);
  vertex(125, 225);
  vertex(95, 215);
  vertex(85, 235);
  // back along the bottom
  vertex(110, 225);
  vertex(135, 235);
  vertex(150, 225);
  vertex(175, 230);
  vertex(190, 222);
  // right side zig-zag
  vertex(215, 222);
  vertex(235, 230);
  vertex(250, 220);
  vertex(270, 230);
  vertex(280, 210);
  vertex(305, 215);
  vertex(315, 190);
  // back along the top
  vertex(290, 195);
  vertex(270, 190);
  vertex(250, 200);
  vertex(230, 195);
  endShape(CLOSE);
	pop();
}

function joyaPart(x,y) {
  push();
  translate(x,y);  

  // 这一部分用角度，push/pop 会恢复设置。   
  angleMode(DEGREES);    

  strokeWeight(1);
  stroke(53, 46, 187);

  // bottom clothes
  push();
  fill(191, 183, 202);
  quad(142, 346, 255, 346, 265, 400, 135, 400);
  arc(200, 400, 130, 20, 0, 180);
  noStroke();
  arc(200, 400, 130, 5, 360, 0);
  pop();

  // cat body left
  push();
  fill(105, 102, 106);
  ellipse(200, 422, 20, 85);
  translate(192, 340);
  rotate(10);
  arc(0, 0, 63, 96, 0, 360);
  pop();

  // cat body right
  push();
  fill(105, 102, 106);
  translate(207, 340);
  rotate(-10);
  arc(0, 0, 63, 96, 0, 360);
  pop();

  // cat body
  push();
  noStroke();
  fill(105, 102, 106);
  ellipse(199, 361, 65);
  pop();

  // right shoulder;
  push();
  fill(191, 183, 202);
  translate(245, 305);
  rotate(70);
  ellipse(0, 0, 130, 64);
  pop();

  // left shoulder;
  push();
  fill(191, 183, 202);
  translate(155, 305);
  rotate(-70);
  ellipse(0, 0, 130, 64);
  pop();
// collar
  push();
  fill(209, 183, 195);
  rectMode(CENTER);
  rect(200, 240, 50, 12, 5);
  pop();

  // collar 2
  push();
  fill(209, 183, 195);
  ellipse(200, 258, 60, 40);
  noStroke();
  ellipse(200, 243, 43, 15);
  pop();

  // left ear
  fill(105, 102, 106);
  triangle(173, 260, 170, 286, 194, 272);

  // right ear
  triangle(227, 260, 230, 286, 206, 272);

  // left cat head
  push();
  fill(105, 102, 106);
  translate(190, 285);
  rotate(-30);
  arc(0, 0, 50, 30, 180, 0);
  pop();

  // right cat head
  push();
  fill(105, 102, 106);
  translate(210, 285);
  rotate(30);
  arc(0, 0, 50, 30, 180, 0);
  pop();

  // bottom head
  arc(200, 294, 65, 28, 0, 180);

  // center head
  push();
  noStroke();
  arc(200, 286, 60, 36, 0, 360);
  pop();

  // right lower shoulder
  push();
  fill(191, 183, 202);
  translate(244, 332);
  rotate(-32);
  arc(0, 0, 38, 75, -180, -45);
  pop();

  // left lower shoulder
  push();
fill(191, 183, 202);
  translate(156, 332);
  rotate(32);
  arc(0, 0, 38, 75, 180, 0);
  pop();

  // hands
  push();
  translate(191, 313);
  fill(255, 247, 235);
  rotate(-20);
  ellipse(0, 0, 30, 18);
  pop();

  push();
  translate(206, 313);
  fill(255, 247, 235);
  rotate(20);
  ellipse(0, 0, 30, 18);
  pop();

  // cat left hand
  push();
  fill(105, 102, 106);
  translate(183, 318);
  rotate(-75);
  arc(0, 0, 40, 15, 360, 0);
  pop();

  // cat right hand
  push();
  fill(105, 102, 106);
  translate(215, 318);
  rotate(75);
  arc(0, 0, 40, 15, 360, 0);
  pop();

  // cat left leg
  push();
  fill(105, 102, 106);
  translate(183, 369);
  rotate(100);
  arc(0, 0, 45, 15, 100, 380);
  pop();

  // cat right leg
  push();
  fill(105, 102, 106);
  translate(216, 369);
  rotate(-100);
  arc(0, 0, 45, 15, -200, 90);
  pop();

  // wings top-left
  push();
  fill(225, 250, 248);
  translate(100, 278);
  rotate(38);
ellipse(0, 0, 48, 25);
  pop();

  // wings top-right
  push();
  fill(225, 250, 248);
  translate(300, 278);
  rotate(-38);
  ellipse(0, 0, 48, 25);
  pop();

  // wings bottom-left
  push();
  fill(225, 250, 248);
  translate(100, 288);
  rotate(10);
  ellipse(0, 0, 38, 18);
  pop();

  // wings bottom-right
  push();
  fill(225, 250, 248);
  translate(300, 288);
  rotate(-10);
  ellipse(0, 0, 38, 18);
  pop();

  // wings left
  push();
  fill(225, 250, 248);
  translate(103, 285);
  noStroke();
  rotate(15);
  ellipse(0, 0, 35, 17);
  pop();

  // wings right
  push();
  fill(225, 250, 248);
  translate(297, 285);
  noStroke();
  rotate(-15);
  ellipse(0, 0, 35, 17);
  pop();

  // 猫的眼睛
  push();
  fill(53, 46, 187);
  ellipse(190, 277, 2, 5);
  ellipse(210, 277, 2, 5);
  pop();

  push();
  translate(197, 282);
  rotate(20);
arc(0, 0, 6, 6, 0, 180);
  pop();

  push()
  translate(203, 282);
  rotate(-20);
  arc(0, 0, 6, 6, 0, 180);
  pop();

  push();
  line(178, 284, 182, 284);
  line(218, 284, 222, 284);
  line(218, 287, 222, 289);
  line(178, 289, 182, 287);
  line(196, 380, 202, 385);
  line(202, 380, 196, 385);
  pop();


  pop(); 
}
// x、y 控制腰部位置；legLength 腿长；legSpacing 腿距；shoeSize 鞋宽
function drawLegs(x, y, legLength, legSpacing, shoeSize) {
  push();
  translate(x, y);
  drawOneLeg(-legSpacing / 2, legLength, shoeSize, -1);
  drawOneLeg(legSpacing / 2, legLength, shoeSize, 1);
  pop();
}

function drawOneLeg(legX, legLength, shoeSize, direction) {
  push();
  translate(legX, 0);
  rectMode(CORNER);
  ellipseMode(CENTER);
  let legWidth = 12;
  let bootLength = legLength * 0.4;
  stroke(0);
  strokeWeight(2);
  fill(255);
  rect(-legWidth / 2, 0, legWidth, legLength - bootLength);
  fill(0);
  rect(-legWidth / 2, legLength - bootLength, legWidth, bootLength);
  noStroke();
  ellipse(direction * shoeSize * 0.3, legLength, shoeSize, shoeSize * 0.4);
  pop();
}

function drawSkirt(x, y, skirtWidth, skirtHeight) {
  push();
  translate(x, y);
  rectMode(CORNER);
  noStroke();
  fill(230, 30, 160);
  rect(-skirtWidth / 2, 0, skirtWidth, skirtHeight);
  pop();
}
