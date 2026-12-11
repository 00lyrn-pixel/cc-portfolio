let shade = 40;
let change = 0.4;

function setup() {
  createCanvas(600, 600).parent("sketch");
  noStroke();
}

function draw() {
  background(180);

  // 背景逐渐变亮变暗
  shade = shade + change;

  if (shade > 210) {
    change = -0.4;
  } else if (shade < 40) {
    change = 0.4;
  }

  // 按住鼠标时，暂时隐藏背景图案
  if (mouseIsPressed) {
    background(180);
  } else {
    // 用嵌套循环画两边的棋盘格
    for (let x = 0; x < width; x = x + 30) {
      for (let y = 0; y < 480; y = y + 30) {
        let colorValue;

        if (x < 300) {
          colorValue = shade;
        } else {
          colorValue = 255 - shade;
        }

        if ((x / 30 + y / 30) % 2 === 0) {
          fill(colorValue);
        } else {
          fill(colorValue + 25);
        }

        rect(x, y, 30, 30);
      }
    }
  }

  // 这两个方块一直使用同一个颜色
  fill(128);
  rect(100, 190, 100, 100);
  rect(400, 190, 100, 100);

  fill(30);
  textAlign(CENTER);
  textSize(20);
  text("Are these the same gray?", 300, 530);

  textSize(14);
  text("Hold the mouse to remove the background.", 300, 565);
}
