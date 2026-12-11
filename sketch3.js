let circleSize = 100;
let breathingIn = true;
let breaths = 0;
let lastUpdate = 0;


function setup() {
  createCanvas(600, 600).parent("sketch");
  textAlign(CENTER);
}


function draw() {
  background(235, 230, 220);


  // 每隔一小段时间，改变一次圆的大小
  if (millis() - lastUpdate > 30) {
    if (breathingIn) {
      circleSize = circleSize + 2;


      if (circleSize >= 300) {
        breathingIn = false;
      }
    } else {
      circleSize = circleSize - 2;


      if (circleSize <= 100) {
        breathingIn = true;
        breaths = breaths + 1;
      }
    }


    lastUpdate = millis();
  }


  noStroke();
  fill(120, 155, 150);
  circle(300, 280, circleSize);


  fill(45);
  textSize(22);


  if (breathingIn) {
    text("Breathe in", 300, 475);
  } else {
    text("Breathe out", 300, 475);
  }


  textSize(16);
  text(breaths + " breaths have passed", 300, 520);


  textSize(13);
  text("One breath at a time.", 300, 565);
}
